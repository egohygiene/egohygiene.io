import { type Brief, fields } from "./jobs";

// This adapter compiles the brief to a reproducible variation of one test
// sound. It makes no inference about genre, arrangement or musical style.
function compileMock(brief: Readonly<Brief>) {
  let seed = 37;
  for (const key of fields) {
    for (const char of brief[key]) seed = (Math.imul(seed, 31) + char.charCodeAt(0)) >>> 0;
    seed = (Math.imul(seed, 31) + 1) >>> 0;
  }
  return { seed, rate: 12000, seconds: 3 };
}

// Deterministic, non-musical foley for the mock transport. One mono PCM
// buffer, no uploaded sample, melody, oscillator, worker or network request.
export function windPreview(brief: Readonly<Brief>) {
  const request = compileMock(brief);
  const { rate } = request;
  const frames = request.seconds * rate;
  const data = new Uint8Array(44 + frames * 2);
  const view = new DataView(data.buffer);
  const text = (offset: number, value: string) => data.set(new TextEncoder().encode(value), offset);
  text(0, "RIFF");
  view.setUint32(4, data.length - 8, true);
  text(8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, frames * 2, true);
  let seed = request.seed,
    low = 0,
    high = 0;
  for (let i = 0; i < frames; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    const swell = Math.sin((Math.PI * i) / frames) ** 2;
    low += (noise - low) * (0.05 + 0.1 * swell);
    high += (low - high) * 0.016;
    view.setInt16(44 + i * 2, Math.round((low - high) * 12500 * swell), true);
  }
  return data;
}
