import { useEffect, useRef, useState } from "react";
import { Poster } from "./poster";
import "./mug.css";

type Mug = Awaited<ReturnType<typeof import("./mug-scene").createMug>>;
export default function MugStudy() {
  const [stillOnly, setStillOnly] = useState(true);
  const [mode, setMode] = useState<"still" | "loading" | "live" | "failed">("still");
  const [angle, setAngle] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Mug | null>(null);
  const drag = useRef<{ id: number; x: number; start: number } | null>(null);
  const started = mode === "loading" || mode === "live";
  const live = mode === "live";

  useEffect(() => {
    const query = window.matchMedia("(max-width: 600px), (prefers-reduced-motion: reduce)");
    const sync = () => {
      setStillOnly(query.matches);
      if (query.matches) setMode("still");
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const target = canvas.current;
    if (!started || !target) return;
    let active = true;
    const fail = () => {
      if (active) setMode("failed");
    };
    import("./mug-scene")
      .then(async ({ createMug }) => {
        if (!active) return;
        const mug = await createMug(target, fail);
        if (!active) {
          mug.dispose();
          return;
        }
        scene.current = mug;
        setMode("live");
        target.focus({ preventScroll: true });
      })
      .catch(fail);
    return () => {
      active = false;
      scene.current?.dispose();
      scene.current = null;
      drag.current = null;
    };
  }, [started]);
  useEffect(() => {
    if (live) scene.current?.draw(angle);
  }, [live, angle]);
  const turn = (degrees: number) => setAngle(((Math.round(degrees) % 360) + 360) % 360);
  return (
    <div className="experiment-body">
      <div className="mug-stage">
        {!live && <Poster />}
        {started && (
          <canvas
            ref={canvas}
            tabIndex={0}
            aria-label="Rotate the mug with Left and Right. Home resets the view."
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") turn(angle - 30);
              else if (e.key === "ArrowRight") turn(angle + 30);
              else if (e.key === "Home") turn(0);
              else return;
              e.preventDefault();
            }}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { id: e.pointerId, x: e.clientX, start: angle };
            }}
            onPointerMove={(e) => {
              const origin = drag.current;
              if (origin?.id === e.pointerId) turn(origin.start + (e.clientX - origin.x) * 0.7);
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
          />
        )}
      </div>
      <div className="mug-controls">
        {live ? (
          <>
            <button type="button" onClick={() => turn(angle - 30)}>
              Turn left
            </button>
            <output aria-label="Rotation">{angle}°</output>
            <button type="button" onClick={() => turn(angle + 30)}>
              Turn right
            </button>
            <button type="button" onClick={() => turn(0)}>
              Reset view
            </button>
            <button type="button" onClick={() => setMode("still")}>
              Show still
            </button>
          </>
        ) : (
          !stillOnly &&
          mode !== "failed" && (
            <button
              type="button"
              disabled={started}
              onClick={() => {
                turn(0);
                setMode("loading");
              }}
            >
              Start 3D
            </button>
          )
        )}
        <span role="status">
          {live
            ? "Drag or use the arrow keys."
            : mode === "loading"
              ? "Loading 3D…"
              : mode === "failed"
                ? "3D unavailable. Showing the still."
                : "Still view · Sunrise"}
        </span>
      </div>
    </div>
  );
}
