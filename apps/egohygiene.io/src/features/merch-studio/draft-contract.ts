export type NewMerchDraft = {
  title: string;
  description: string;
  productType: string;
};

export interface MerchDraft extends NewMerchDraft {
  readonly id: string;
}

/** Draft records stay private to the selected connector. Saving never publishes a product. */
export interface DraftStore {
  list(): Promise<MerchDraft[]>;
  /** Omit the ID to create a draft; an explicit ID must already exist. */
  save(input: NewMerchDraft, id?: string): Promise<MerchDraft>;
  remove(id: string): Promise<void>;
}

export const merchDraftFieldLimits = {
  title: 120,
  description: 1000,
  productType: 80,
} as const;

function draftText(value: unknown, label: string, maxLength: number): string {
  const text = typeof value === "string" ? value.trim() : "";
  if (text.length === 0 || text.length > maxLength) {
    throw new Error(`${label} must be between 1 and ${maxLength} characters.`);
  }
  return text;
}

export function parseDraftInput(input: NewMerchDraft | Record<string, unknown>): NewMerchDraft {
  const { title, description, productType } = input;
  return {
    title: draftText(title, "Title", merchDraftFieldLimits.title),
    description: draftText(description, "Description", merchDraftFieldLimits.description),
    productType: draftText(productType, "Product type", merchDraftFieldLimits.productType),
  };
}
