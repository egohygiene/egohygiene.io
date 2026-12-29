import { Component, type ReactNode, Suspense, useRef, useState } from "react";
import { experiments, phases } from "./registry";

class ExperimentBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? (
      <p role="alert">This experiment could not load. Choose another study or reload the page.</p>
    ) : (
      this.props.children
    );
  }
}

export function Library() {
  const field = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [phase, setPhase] = useState("");
  const [selection, setSelection] = useState("");
  const matches = experiments.filter(
    (entry) =>
      (!phase || entry.phase === phase) &&
      [entry.title, entry.summary, ...entry.tags]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const active = matches.find((item) => item.id === selection) ?? matches[0];
  return (
    <section className="experiments" aria-labelledby="studies-heading">
      <div className="experiment-tools">
        <h2 id="studies-heading">Experiments</h2>
        <label>
          Search experiments
          <input
            type="search"
            ref={field}
            value={search}
            placeholder="Filter by name or tag"
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <label>
          Status
          <select value={phase} onChange={(e) => setPhase(e.target.value)}>
            <option value="">All statuses</option>
            {phases.map((status) => (
              <option value={status} key={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="lab-count" aria-live="polite">
        {matches.length} {matches.length === 1 ? "study" : "studies"}
        {active ? ` · Showing ${active.title}` : " found"}
      </p>
      {active ? (
        <div className="study-layout">
          <nav aria-label="Select an experiment">
            {matches.map((item) => (
              <button
                type="button"
                key={item.id}
                aria-controls="study"
                aria-pressed={item === active}
                onClick={() => setSelection(item.id)}
              >
                <strong>{item.title}</strong>
                <span>{item.phase}</span>
              </button>
            ))}
          </nav>
          <article key={active.id} id="study" aria-labelledby="current-study">
            <h3 id="current-study">{active.title}</h3>
            <p>{active.summary}</p>
            <ExperimentBoundary>
              <Suspense fallback={<p role="status">Loading study…</p>}>
                <active.View />
              </Suspense>
            </ExperimentBoundary>
            <details>
              <summary>Study notes</summary>
              <dl>
                {Object.entries({
                  Source: active.source,
                  Fixture: active.controls,
                  Constraints: active.constraints,
                  Findings: active.findings,
                  Destination: active.destination,
                  Decision: active.decision,
                }).map(([title, value]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </article>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setSearch("");
            field.current?.focus();
            setPhase("");
          }}
        >
          Clear filters
        </button>
      )}
    </section>
  );
}
