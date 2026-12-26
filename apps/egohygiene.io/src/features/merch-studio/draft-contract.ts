import { z } from "zod";

export const merchDraftFieldLimits = {
  title: 120,
  description: 1000,
  productType: 80,
  artworkRef: 80,
  size: 32,
  color: 60,
  variants: 32,
} as const;

function draftText(label: string, limit: number) {
  const error = `${label} must be between 1 and ${limit} characters.`;
  return z.string({ error }).trim().min(1, error).max(limit, error);
}

export const legacyDraftSchema = z.strictObject({
  title: draftText("Title", merchDraftFieldLimits.title),
  productType: draftText("Product type", merchDraftFieldLimits.productType),
  description: draftText("Description", merchDraftFieldLimits.description),
});

const variantSchema = z.strictObject({
  id: z.uuid().toLowerCase(),
  size: draftText("Size", merchDraftFieldLimits.size),
  color: draftText("Color", merchDraftFieldLimits.color),
});

const variants = z
  .array(variantSchema)
  .max(merchDraftFieldLimits.variants)
  .superRefine((rows, ctx) => {
    const ids = new Set<string>();
    const pairs = new Map<string, number>();
    rows.forEach(({ id, size, color }, index) => {
      if (ids.has(id)) {
        ctx.addIssue({
          code: "custom",
          path: [index, "id"],
          message: "Each variant needs a unique ID.",
        });
      }
      ids.add(id);
      const pair = JSON.stringify([size.toLowerCase(), color.toLowerCase()]);
      const previous = pairs.get(pair);
      if (previous !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: [index, "color"],
          message: `Variant ${index + 1} matches variant ${previous + 1}. Change its size or color.`,
        });
      } else {
        pairs.set(pair, index);
      }
    });
  });

export const draftOptionsSchema = z.strictObject({
  artworkRef: z
    .string()
    .trim()
    .max(merchDraftFieldLimits.artworkRef)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/u,
      "Use a short artwork key with lowercase letters, numbers and hyphens, such as signal-grid-v1.",
    )
    .optional(),
  variants: variants.optional(),
});

export const draftInputSchema = legacyDraftSchema.extend(draftOptionsSchema.shape);
export type DraftVariant = z.infer<typeof variantSchema>;
export type NewMerchDraft = z.infer<typeof draftInputSchema>;
export type MerchDraft = NewMerchDraft & { readonly id: string };

export function parseDraftInput(input: unknown): NewMerchDraft {
  const result = draftInputSchema.safeParse(input);
  if (!result.success) throw new Error(result.error.issues[0]?.message ?? "Invalid draft.");
  return result.data;
}

/** Draft records stay private to the selected connector. Saving never publishes a product. */
export interface DraftStore {
  list(): Promise<MerchDraft[]>;
  /** Omit the ID to create a draft; an explicit ID must already exist. */
  save(input: NewMerchDraft, id?: string): Promise<MerchDraft>;
  remove(id: string): Promise<void>;
}
