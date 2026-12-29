import type { Locator, Page } from "@playwright/test";

export async function tabTo(page: Page, locator: Locator) {
  for (let count = 0; count < 60; count += 1) {
    await page.keyboard.press("Tab");
    if (await locator.evaluate((element) => element === document.activeElement)) return;
  }
  throw new Error("Expected control was not reachable by Tab");
}

/** Selected flat surfaces only: resolve CSS colors and composite translucent ancestors. */
export async function contrast(locator: Locator, focus = false) {
  return locator.evaluate((element, checkFocus) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    type Rgb = [number, number, number];
    type Rgba = [number, number, number, number];
    function rgba(value: string): Rgba {
      if (!context) throw new Error("Color parser is unavailable");
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      const [red = 0, green = 0, blue = 0, alpha = 0] = context.getImageData(0, 0, 1, 1).data;
      return [red, green, blue, alpha / 255];
    }
    function over(front: Rgba, back: Rgb): Rgb {
      const alpha = front[3];
      return [
        front[0] * alpha + back[0] * (1 - alpha),
        front[1] * alpha + back[1] * (1 - alpha),
        front[2] * alpha + back[2] * (1 - alpha),
      ];
    }
    function composedBackground(start: Element | null): Rgb {
      if (!start) throw new Error("No opaque contrast background");
      const style = getComputedStyle(start);
      if (style.backgroundImage !== "none" || style.opacity !== "1") {
        throw new Error("Selected contrast surface requires visual background review");
      }
      const color = rgba(style.backgroundColor);
      if (color[3] === 1) return [color[0], color[1], color[2]];
      return over(color, composedBackground(start.parentElement));
    }

    const background = composedBackground(checkFocus ? element.parentElement : element);
    const style = getComputedStyle(element);
    const foreground = over(rgba(checkFocus ? style.outlineColor : style.color), background);
    function luminance(color: Rgb) {
      function linear(value: number) {
        const normalized = value / 255;
        return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
      }
      return linear(color[0]) * 0.2126 + linear(color[1]) * 0.7152 + linear(color[2]) * 0.0722;
    }
    const foregroundLuminance = luminance(foreground);
    const backgroundLuminance = luminance(background);
    return {
      text: element.textContent?.trim().slice(0, 100),
      foreground,
      background,
      ratio:
        (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) /
        (Math.min(foregroundLuminance, backgroundLuminance) + 0.05),
      outline: style.outlineStyle,
      outlineWidth: Number.parseFloat(style.outlineWidth),
    };
  }, focus);
}
