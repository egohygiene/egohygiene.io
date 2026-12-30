import { createTermMedia, type TermMedia } from "@egohygiene/knowledge";
import { type Index, type Page, ReferenceList } from "./KnowledgePages";

/** A bad optional supplement must never prevent the definition from rendering. */
export function optionalMedia(index: Index, input: unknown, available: ReadonlySet<string>) {
  try {
    return createTermMedia(index, input, available);
  } catch {
    return undefined;
  }
}
type Track = TermMedia["tracks"][number];
function Recording({ track }: { track: Track }) {
  const description = `credit-${track.id}`;
  const tags = [track.genre, track.mood, track.bpm && `${track.bpm} BPM`]
    .filter(Boolean)
    .join(" · ");
  return (
    <>
      <p id={description}>
        {track.creator} · {track.rights}
      </p>
      {tags && <p>{tags}</p>}
      {track.preview ? (
        <details data-recording="">
          <summary>Listen to {track.title}</summary>
          <button type="button" hidden>
            Play {track.title}
          </button>
          <p role="status" />
          <audio
            hidden
            aria-label={`${track.title} by ${track.creator}`}
            aria-describedby={description}
            controls
            preload="none"
          >
            <track
              kind="captions"
              label="English"
              srcLang="en"
              data-file={`/audio/${track.id}.vtt`}
            />
          </audio>
          <p>
            <a data-file="" href={track.preview}>
              Open {track.title} directly
            </a>
          </p>
        </details>
      ) : (
        <p>Audio preview unavailable.</p>
      )}
    </>
  );
}
export function TermAudio({ id, media }: { id: string; media: TermMedia | undefined }) {
  const tracks = media?.forTerm(id) ?? [];
  if (!tracks.length) return <p>No recordings available for this term.</p>;
  return (
    <section aria-label="Recordings">
      <h2>Recordings</h2>
      {tracks.map((track) => (
        <article key={track.id}>
          <h3>
            <a href={track.canonicalUrl}>{track.title}</a>
          </h3>
          <Recording track={track} />
        </article>
      ))}
    </section>
  );
}
export function recordingPages(media: TermMedia): Page[] {
  return media.tracks.map((track) => ({
    path: track.canonicalUrl,
    title: track.title,
    body: (
      <>
        <h1>{track.title}</h1>
        <Recording track={track} />
        <h2>Terms</h2>
        <ReferenceList nodes={track.terms} />
        {track.synapses.length > 0 && (
          <>
            <h2>Synapses</h2>
            <ReferenceList nodes={track.synapses} />
          </>
        )}
      </>
    ),
  }));
}
