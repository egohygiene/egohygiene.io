import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import {
  type DraftVariant,
  draftInputSchema,
  type MerchDraft,
  merchDraftFieldLimits,
  type NewMerchDraft,
} from "./draft-contract";

type DraftFormProps = {
  readonly draft: MerchDraft | undefined;
  readonly busy: boolean;
  readonly onSave: (input: NewMerchDraft) => Promise<void>;
  readonly onCancel: () => void;
};

const blankDraft: NewMerchDraft = { title: "", productType: "", description: "" };
const fields = [
  { name: "title", label: "Product title" },
  { name: "productType", label: "Product type" },
  { name: "description", label: "Description" },
] as const;

export function DraftForm({ draft, busy, onSave, onCancel }: DraftFormProps) {
  const headingId = useId();
  const [input, setInput] = useState<NewMerchDraft>(() => {
    if (!draft) return blankDraft;
    const { id: _id, ...values } = draft;
    return values;
  });
  const [focusTarget, setFocusTarget] = useState<{ name: string; message?: string } | undefined>({
    name: "title",
  });
  const form = useRef<HTMLFormElement>(null);
  const invalid = focusTarget?.message ? focusTarget : undefined;
  const variants = input.variants ?? [];
  const errorId = `${headingId}-validation`;

  useEffect(() => {
    if (!focusTarget) return;
    const field = form.current?.elements.namedItem(focusTarget.name);
    if (field instanceof HTMLElement) field.focus();
  }, [focusTarget]);

  function fieldError(name: string) {
    return invalid?.name === name ? (
      <span id={errorId} role="alert">
        {invalid.message}
      </span>
    ) : null;
  }

  function fieldProps(name: string) {
    const hasError = invalid?.name === name;
    return {
      name,
      disabled: busy,
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? errorId : undefined,
    };
  }

  function updateFields(changes: Partial<NewMerchDraft>, focus?: string) {
    setFocusTarget(focus ? { name: focus } : undefined);
    setInput((current) => ({ ...current, ...changes }));
  }

  function addVariant() {
    updateFields(
      { variants: [...variants, { id: crypto.randomUUID(), size: "", color: "" }] },
      `variants.${variants.length}.size`,
    );
  }

  function removeVariant(index: number) {
    const remaining = variants.filter((_, position) => position !== index);
    updateFields(
      { variants: remaining.length ? remaining : undefined },
      index < remaining.length ? `variants.${index}.size` : "addVariant",
    );
  }

  function updateVariant(row: DraftVariant, key: "size" | "color", value: string) {
    updateFields({
      variants: variants.map((item) => (item.id === row.id ? { ...item, [key]: value } : item)),
    });
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const result = draftInputSchema.safeParse(input);
    if (!result.success) {
      const issue = result.error.issues[0];
      if (issue) setFocusTarget({ name: issue.path.join("."), message: issue.message });
      return;
    }
    setFocusTarget(undefined);
    await onSave(result.data);
  }

  return (
    <form
      ref={form}
      noValidate
      className="merch-draft-editor__form"
      onSubmit={(event) => void save(event)}
    >
      <h3>{draft ? "Edit draft" : "Create a draft"}</h3>
      {fields.map(({ name, label }) => (
        <div key={name} className="merch-draft-editor__field">
          <label htmlFor={`${headingId}-${name}`}>{label}</label>
          {name === "description" ? (
            <textarea
              id={`${headingId}-${name}`}
              value={input[name]}
              {...fieldProps(name)}
              onChange={(event) => updateFields({ [name]: event.currentTarget.value })}
              maxLength={merchDraftFieldLimits[name]}
              rows={5}
              required
            />
          ) : (
            <input
              id={`${headingId}-${name}`}
              value={input[name]}
              {...fieldProps(name)}
              onChange={(event) => updateFields({ [name]: event.currentTarget.value })}
              maxLength={merchDraftFieldLimits[name]}
              required
            />
          )}
          {fieldError(name)}
        </div>
      ))}
      <div className="merch-draft-editor__field">
        <label htmlFor={`${headingId}-artwork`}>Artwork key (optional)</label>
        <input
          id={`${headingId}-artwork`}
          {...fieldProps("artworkRef")}
          aria-describedby={invalid?.name === "artworkRef" ? errorId : `${headingId}-hint`}
          value={input.artworkRef ?? ""}
          maxLength={merchDraftFieldLimits.artworkRef}
          onChange={(event) => updateFields({ artworkRef: event.currentTarget.value || undefined })}
        />
        {fieldError("artworkRef")}
      </div>
      <p id={`${headingId}-hint`}>
        Use a short name like signal-grid-v1. Keep files and links private.
      </p>
      <div className="merch-draft-editor__options">
        <h4>Variants (optional)</h4>
        <p>One size and color per row. These are ideas, not stock.</p>
        {variants.map((row, index) => (
          <fieldset className="merch-draft-editor__variant" key={row.id}>
            <legend>Variant {index + 1}</legend>
            {(["size", "color"] as const).map((key) => (
              <div key={key} className="merch-draft-editor__field">
                <label htmlFor={`${headingId}-${row.id}-${key}`}>
                  {key === "size" ? "Size" : "Color"}
                </label>
                <input
                  id={`${headingId}-${row.id}-${key}`}
                  {...fieldProps(`variants.${index}.${key}`)}
                  value={row[key]}
                  maxLength={merchDraftFieldLimits[key]}
                  onChange={(event) => updateVariant(row, key, event.currentTarget.value)}
                  required
                />
                {fieldError(`variants.${index}.${key}`)}
              </div>
            ))}
            <button type="button" disabled={busy} onClick={() => removeVariant(index)}>
              Remove variant {index + 1}
            </button>
          </fieldset>
        ))}
        <button
          type="button"
          name="addVariant"
          disabled={busy || variants.length >= merchDraftFieldLimits.variants}
          onClick={addVariant}
        >
          Add variant
        </button>
        {variants.length >= merchDraftFieldLimits.variants ? (
          <p>Limit: {merchDraftFieldLimits.variants} variants per draft.</p>
        ) : null}
      </div>
      <div className="merch-draft-editor__actions">
        <button type="submit" className="store-button" disabled={busy}>
          Save draft
        </button>
        <button type="button" disabled={busy} onClick={onCancel}>
          Cancel editing
        </button>
      </div>
    </form>
  );
}
