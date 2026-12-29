import { useI18n } from "@egohygiene/i18n";
import { useEffect, useMemo, useRef, useState } from "react";
import { type Brief, blank, fields, type Job, phase, restore, submit } from "./jobs";
import { windPreview } from "./wind";
import "./studio.css";

const sessionKey = "dreamscape.flow.v1";
const groups = [
  ["design", fields.slice(0, 4)],
  ["sound", fields.slice(4, 8)],
  ["finish", fields.slice(8)],
] as const;
function resume() {
  try {
    const raw = sessionStorage.getItem(sessionKey);
    const job = restore(raw, Date.now());
    return { job, denied: false, invalid: raw !== null && !job };
  } catch {
    return { job: null, denied: true, invalid: false };
  }
}

function Player({ job }: { job: Job }) {
  const { t } = useI18n();
  const src = useMemo(() => {
    const data = windPreview(job.brief);
    let text = "";
    for (let offset = 0; offset < data.length; offset += 4096) {
      text += String.fromCharCode(...data.subarray(offset, offset + 4096));
    }
    return `data:audio/wav;base64,${btoa(text)}`;
  }, [job]);
  const [error, setError] = useState(false);
  return (
    <div className="flow-player">
      <strong>{t("pages.flow.playback")}</strong>
      <audio
        controls
        preload="metadata"
        src={src}
        aria-label={t("pages.flow.audio")}
        onError={() => setError(true)}
      >
        <track
          kind="captions"
          srcLang="en"
          label={t("pages.flow.playback")}
          src="data:text/vtt,WEBVTT%0A%0A00%3A00.000%20--%3E%2000%3A03.000%0A%5BWind%20swells%20and%20fades%5D%0A"
        />
      </audio>
      {error && <p role="alert">{t("pages.flow.unsupported")}</p>}
    </div>
  );
}

export default function Studio() {
  const { t } = useI18n();
  const copy = (key: string) => t(`pages.flow.${key}`);
  const [initial] = useState(resume);
  const [job, setJob] = useState<Job | null>(initial.job);
  const [brief, setBrief] = useState<Brief>(() => initial.job?.brief ?? blank());
  const [clock, setClock] = useState(Date.now);
  const [simulate, setSimulate] = useState(false);
  const [denied, setDenied] = useState(initial.denied);
  const [invalid, setInvalid] = useState(false);
  const status = job ? phase(job, clock) : null;
  const working = status === "working" || status === "queued";
  const destination = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const moved = useRef(false);
  const populated = fields.filter((key) => brief[key].trim());
  useEffect(() => {
    if (!working) return;
    const timer = window.setInterval(() => setClock(Date.now()), 200);
    return () => window.clearInterval(timer);
  }, [working]);
  useEffect(() => {
    if (job === null && !initial.invalid && !moved.current) return;
    try {
      if (job) sessionStorage.setItem(sessionKey, JSON.stringify(job));
      else sessionStorage.removeItem(sessionKey);
      setDenied(false);
    } catch {
      setDenied(true);
    }
    if (moved.current) {
      if (job) destination.current?.focus();
      else input.current?.focus();
      moved.current = false;
    }
  }, [job, initial.invalid]);

  function start(fail: boolean) {
    if (!brief.title.trim() || !brief.world.trim()) {
      setInvalid(true);
      return;
    }
    const now = Date.now();
    const next = submit(brief, fail, now);
    setBrief(next.brief);
    setClock(now);
    moved.current = true;
    setJob(next);
  }
  function edit(clear: boolean) {
    if (clear) setBrief(blank());
    setSimulate(false);
    setInvalid(false);
    if (job) {
      moved.current = true;
      setJob(null);
    } else input.current?.focus();
  }
  function sample() {
    const draft = blank();
    for (const key of fields)
      draft[key] = brief[key].trim() ? brief[key] : copy(`sampleBrief.${key}`);
    setBrief(draft);
    setInvalid(false);
    input.current?.focus();
  }

  return (
    <div className="flow-workspace">
      {!job && (
        <form
          id="flow-form"
          className="flow-panel"
          onSubmit={(e) => {
            e.preventDefault();
            start(simulate);
          }}
        >
          <div className="flow-row">
            <h2>{copy("inputs")}</h2>
            <button type="button" onClick={sample}>
              {copy("sample")}
            </button>
          </div>
          <p>{copy("hint")}</p>
          {groups.map(([group, keys]) => (
            <fieldset key={group}>
              <legend>{copy(group)}</legend>
              <div className="flow-fields">
                {keys.map((key) => (
                  <label key={key}>
                    {copy(`fields.${key}`)}
                    <input
                      type="text"
                      ref={key === "title" ? input : undefined}
                      autoComplete="off"
                      placeholder={copy(`sampleBrief.${key}`)}
                      maxLength={180}
                      required={key === "title" || key === "world"}
                      value={brief[key]}
                      onChange={(e) => {
                        setBrief({ ...brief, [key]: e.currentTarget.value });
                        setInvalid(false);
                      }}
                    />
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </form>
      )}
      <section className="flow-panel flow-brief" aria-labelledby="brief-title">
        <div className="flow-row">
          <h2 id="brief-title">{copy("brief")}</h2>
          <span className="flow-count">
            {populated.length} / {fields.length}
          </span>
        </div>
        {populated.length === 0 ? (
          <p>{copy("empty")}</p>
        ) : (
          <dl>
            {populated.map((key) => (
              <div key={key}>
                <dt>{copy(`fields.${key}`)}</dt>
                <dd>{brief[key]}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>
      <section className="flow-panel flow-job" aria-labelledby="flow-job-title">
        <strong>{copy("mock")}</strong>
        <h2 id="flow-job-title" ref={destination} tabIndex={-1}>
          {job ? job.brief.title : copy("submit")}
        </h2>
        <p>{copy("disclosure")}</p>
        {status && job ? (
          <div className="flow-result">
            <p role="status" data-phase={status}>
              {copy(status)}
            </p>
            {status === "ready" ? (
              <Player job={job} />
            ) : (
              <p>{copy(working ? "pending" : "failure")}</p>
            )}
          </div>
        ) : (
          <label className="flow-toggle">
            <input
              type="checkbox"
              checked={simulate}
              onChange={(e) => setSimulate(e.target.checked)}
            />
            {copy("simulate")}
          </label>
        )}
        {invalid && <p role="alert">{copy("validation")}</p>}
        <div className="flow-row">
          {!job ? (
            <button className="flow-primary" type="submit" form="flow-form">
              {copy("submit")}
            </button>
          ) : (
            <>
              {status === "failed" && (
                <button className="flow-primary" type="button" onClick={() => start(false)}>
                  {copy("retry")}
                </button>
              )}
              <button type="button" onClick={() => edit(false)}>
                {copy("edit")}
              </button>
            </>
          )}
          <button type="button" onClick={() => edit(true)}>
            {copy("clear")}
          </button>
        </div>
        <p className="flow-privacy">{copy(denied ? "denied" : "privacy")}</p>
      </section>
    </div>
  );
}
