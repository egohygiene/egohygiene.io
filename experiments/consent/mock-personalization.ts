export function start() {
  document.documentElement.classList.add("palette-demo");
  return () => document.documentElement.classList.remove("palette-demo");
}
