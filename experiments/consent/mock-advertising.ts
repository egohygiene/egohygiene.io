export function start() {
  const offer = document.createElement("p");
  offer.textContent = document.documentElement.lang === "es" ? "Oferta de ejemplo" : "Sample offer";
  document.querySelector("main")?.append(offer);
  return () => offer.remove();
}
