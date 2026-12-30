// A reversible, tab-local counter. Importing this module does no work.
export function start() {
  const counter = document.createElement("button");
  const label = document.documentElement.lang === "es" ? "Visitas de ejemplo" : "Sample visits";
  let count = 0;
  counter.textContent = `${label} · 0`;
  counter.onclick = () => {
    counter.textContent = `${label} · ${++count}`;
  };
  document.querySelector("main")?.append(counter);
  return () => {
    counter.onclick = null;
    counter.remove();
  };
}
