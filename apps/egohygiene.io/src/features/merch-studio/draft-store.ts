import {
  type DraftStore,
  legacyDraftSchema,
  type MerchDraft,
  parseDraftInput,
} from "./draft-contract.ts";

export {
  type DraftStore,
  type MerchDraft,
  merchDraftFieldLimits,
  type NewMerchDraft,
} from "./draft-contract.ts";

export const merchDraftStorageKey = "egohygiene:merch-studio:drafts";

const sampleDraft: MerchDraft = {
  id: "mock-signal-grid-tee",
  title: "Signal Grid Tee",
  description: "Fictional sample for trying the local merch studio.",
  productType: "T-shirt",
  artworkRef: "signal-grid-v1",
  variants: [
    { id: "31764b52-5c0c-44d0-841c-e1ba98eaf390", size: "M", color: "Ink" },
    { id: "ee5c7244-6af6-4442-956b-dd5c57c52e1b", size: "L", color: "Ink" },
  ],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isDraftId(value: unknown): value is string {
  return (
    typeof value === "string" && value.length <= 100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(value)
  );
}

function parseStoredDrafts(raw: string): MerchDraft[] {
  const envelope: unknown = JSON.parse(raw);
  if (!isRecord(envelope)) throw new Error("Invalid merch draft storage envelope.");
  const { version, drafts } = envelope;
  if ((version !== 1 && version !== 2) || !Array.isArray(drafts))
    throw new Error("Unsupported merch draft storage format.");

  const ids = new Set<string>();
  return drafts.map((value: unknown) => {
    if (!isRecord(value)) throw new Error("Invalid stored merch draft.");

    const { id, ...input } = value;
    if (!isDraftId(id) || ids.has(id)) throw new Error("Invalid or duplicate merch draft ID.");
    ids.add(id);
    const fields = version === 1 ? legacyDraftSchema.parse(input) : parseDraftInput(input);
    return { ...fields, id };
  });
}

/** Browser-local mock. Each operation reads the latest snapshot from this browser profile. */
export function createLocalDraftStore(
  storage: Pick<Storage, "getItem" | "setItem">,
  makeId: () => string = () => globalThis.crypto.randomUUID(),
): DraftStore {
  function readDrafts(): MerchDraft[] {
    let raw: string | null;
    try {
      raw = storage.getItem(merchDraftStorageKey);
    } catch (cause) {
      throw new Error("Could not read merch drafts from browser storage.", { cause });
    }
    if (raw === null) return [structuredClone(sampleDraft)];

    try {
      return parseStoredDrafts(raw);
    } catch (cause) {
      throw new Error("Saved merch drafts have an invalid or unsupported format.", { cause });
    }
  }

  function writeDrafts(drafts: MerchDraft[]): void {
    try {
      storage.setItem(merchDraftStorageKey, JSON.stringify({ version: 2, drafts }));
    } catch (cause) {
      throw new Error("Could not save merch drafts to browser storage.", { cause });
    }
  }

  return {
    async list() {
      return readDrafts();
    },
    async save(input, id) {
      const fields = parseDraftInput(input);
      const drafts = readDrafts();
      if (id !== undefined) {
        const index = drafts.findIndex((draft) => draft.id === id);
        if (index < 0) throw new Error("This merch draft no longer exists.");

        const updated = { ...fields, id };
        drafts[index] = updated;
        writeDrafts(drafts);
        return updated;
      }

      const newId = makeId();
      if (!isDraftId(newId) || drafts.some((draft) => draft.id === newId)) {
        throw new Error("Could not assign a unique ID to the merch draft.");
      }
      const created = { ...fields, id: newId };
      writeDrafts([...drafts, created]);
      return created;
    },
    async remove(id) {
      const drafts = readDrafts();
      const remaining = drafts.filter((draft) => draft.id !== id);
      if (remaining.length < drafts.length) writeDrafts(remaining);
    },
  };
}
