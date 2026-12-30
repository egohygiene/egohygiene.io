import { useEffect, useState } from "react";
import type { Copy } from "./copy";
import {
  allowed,
  type Choices,
  type Decision,
  decide,
  type Evidence,
  necessaryOnly,
  optional,
  type Policy,
  type Purpose,
  restore,
} from "./policy";

type Vendor = {
  id: string;
  load: () => Promise<{ start: () => () => void }>;
};
export type Vendors = Readonly<Record<Purpose, Vendor>>;

function Script({ vendor, error }: { vendor: Vendor; error: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    let stop: (() => void) | undefined;
    vendor
      .load()
      .then((module) => {
        if (active) stop = module.start();
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
      stop?.();
    };
  }, [vendor]);
  return failed ? (
    <p role="alert">
      {error} ({vendor.id})
    </p>
  ) : null;
}

type Props = {
  policy: Policy;
  vendors: Vendors;
  copy: Copy;
  evidence?: Evidence | undefined;
  onChange?: (decision: Decision) => void;
};

// Remount before reading a changed profile. Never reuse a previous grant for a new policy.
export function Consent(props: Props) {
  const { version, configuration, profile } = props.policy;
  return <Preferences key={`${profile}-${version}-${configuration}`} {...props} />;
}

function Preferences({ policy, vendors, copy, evidence, onChange }: Props) {
  const [draft, setDraft] = useState(necessaryOnly);
  const [result, setResult] = useState<ReturnType<typeof restore>>();
  const permitted = allowed(policy);
  useEffect(() => {
    const restored = restore(policy, { storage: () => window.sessionStorage, evidence });
    setDraft(restored.choices);
    setResult(restored);
  }, [policy, evidence]);

  function apply(choices: Choices) {
    const next = decide(policy, choices, { storage: () => window.sessionStorage, evidence });
    setResult(next);
    setDraft(next.choices);
    onChange?.({ policy, choices: next.choices });
  }

  return (
    <section aria-labelledby="consent-title">
      <h1 id="consent-title">{copy.heading}</h1>
      <p>{copy.description}</p>
      <fieldset disabled={!result}>
        <legend>{copy.purposes}</legend>
        <p>
          <strong>{copy.necessary}</strong> · {copy.storage}
        </p>
        {optional.map((key) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={draft[key]}
              disabled={!permitted[key]}
              onChange={(event) => setDraft({ ...draft, [key]: event.target.checked })}
            />
            <span>
              {copy[key]}
              {!permitted[key] && ` (${copy.disabled})`}
            </span>
          </label>
        ))}
        <div className="actions">
          <button type="button" onClick={() => apply(necessaryOnly)}>
            {copy.withdraw}
          </button>
          <button type="button" onClick={() => apply(permitted)}>
            {copy.accept}
          </button>
          <button type="button" onClick={() => apply(draft)}>
            {copy.save}
          </button>
        </div>
      </fieldset>
      <p role="status" aria-atomic="true">
        {result && copy[result.status]}
      </p>
      <details>
        <summary>
          {copy.policy} {policy.version} · {copy.configuration} {policy.configuration}
        </summary>
        <p>{copy.notice}</p>
        <ul>
          {optional.map((key) => (
            <li key={key}>
              {vendors[key].id} · {copy[key]}
            </li>
          ))}
        </ul>
      </details>
      {optional.map(
        (key) =>
          result?.choices[key] && <Script key={key} vendor={vendors[key]} error={copy.failure} />,
      )}
    </section>
  );
}
