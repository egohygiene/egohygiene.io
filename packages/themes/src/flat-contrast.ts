/** WCAG relative luminance for opaque sRGB colors. Composite CSS in a browser first. */
function luminance(hex: string) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new TypeError("Expected an opaque #RRGGBB color");
  return [0.2126, 0.7152, 0.0722].reduce((sum, weight, index) => {
    const start = index * 2 + 1;
    const c = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return sum + weight * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  }, 0);
}

export function flatContrastRatio(foreground: string, background: string): number {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
