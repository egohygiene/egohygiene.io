import { expect, it } from "vitest";
import { blank } from "./jobs";
import { windPreview } from "./wind";

it("limits the local mock to three seconds of deterministic mono PCM wind", () => {
  const brief = { ...blank(), title: "Glass", world: "Ferry" };
  const data = windPreview(brief);
  const view = new DataView(data.buffer);
  expect(new TextDecoder().decode(data.subarray(0, 4))).toBe("RIFF");
  expect(view.getUint32(4, true) + 8).toBe(data.length);
  expect(view.getUint16(22, true)).toBe(1);
  expect(view.getUint32(40, true)).toBe(view.getUint32(28, true) * 3);
  expect(data.byteLength).toBe(72044);
  expect(data.slice(44).some(Boolean)).toBe(true);
  const second = windPreview(brief);
  const different = windPreview({ ...brief, world: "Forest" });
  expect(different.some((sample, index) => sample !== data[index])).toBe(true);
  expect(data.every((sample, index) => sample === second[index])).toBe(true);
});
