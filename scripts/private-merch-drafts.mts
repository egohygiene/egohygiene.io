import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import {
  type DraftStore,
  draftOptionsSchema,
  parseDraftInput,
} from "../apps/egohygiene.io/src/features/merch-studio/draft-contract.ts";

/** Server-only. The hosting adapter resolves the principal afresh, never from draft fields. */
type Principal = { subject: string; role: string; expiresAtMs: number };
export function openPrivateDrafts(filename: string) {
  const db = new DatabaseSync(filename);
  db.exec(`CREATE TABLE IF NOT EXISTS drafts_v1 (
    owner TEXT NOT NULL, id TEXT PRIMARY KEY, title TEXT NOT NULL,
    description TEXT NOT NULL, productType TEXT NOT NULL
  ) STRICT;
  CREATE INDEX IF NOT EXISTS drafts_owner ON drafts_v1(owner);`);
  // Existing rows predate options. Upgrade once, preserving their owner and stable ID.
  const optionsColumn = db.prepare(
    "SELECT 1 FROM pragma_table_info('drafts_v1') WHERE name='options'",
  );
  if (!optionsColumn.get()) {
    db.exec("ALTER TABLE drafts_v1 ADD COLUMN options TEXT NOT NULL DEFAULT '{}'");
  }
  function connect(resolve: () => Promise<Principal | null>): DraftStore {
    async function owner() {
      const principal = await resolve();
      if (
        principal?.role !== "owner" ||
        !Number.isSafeInteger(principal.expiresAtMs) ||
        principal.expiresAtMs <= Date.now() ||
        typeof principal.subject !== "string" ||
        !principal.subject.trim()
      )
        throw new Error("Owner access required.");
      return principal.subject;
    }
    return {
      async list() {
        const subject = await owner();
        return db
          .prepare(
            "SELECT id,title,description,productType,options FROM drafts_v1 WHERE owner=? ORDER BY rowid",
          )
          .all(subject)
          .map((row) => {
            const { id, options, ...fields } = row;
            if (typeof id !== "string") throw new Error("Invalid draft identifier.");
            if (typeof options !== "string") throw new Error("Invalid draft options.");
            const extras = draftOptionsSchema.parse(JSON.parse(options));
            return { ...parseDraftInput(fields), ...extras, id };
          });
      },
      async save(input, id) {
        const subject = await owner();
        const fields = parseDraftInput(input);
        const key = id ?? randomUUID();
        const values = [
          fields.title,
          fields.description,
          fields.productType,
          JSON.stringify({ artworkRef: fields.artworkRef, variants: fields.variants }),
          subject,
          key,
        ] as const;
        if (id === undefined)
          db.prepare(
            "INSERT INTO drafts_v1 (title,description,productType,options,owner,id) VALUES (?,?,?,?,?,?)",
          ).run(...values);
        else if (
          !db
            .prepare(
              "UPDATE drafts_v1 SET title=?,description=?,productType=?,options=? WHERE owner=? AND id=?",
            )
            .run(...values).changes
        )
          throw new Error("Draft unavailable.");
        return { ...fields, id: key };
      },
      async remove(id) {
        const subject = await owner();
        if (!db.prepare("DELETE FROM drafts_v1 WHERE owner=? AND id=?").run(subject, id).changes)
          throw new Error("Draft unavailable.");
      },
    };
  }
  return { connect, close: () => db.close() };
}
