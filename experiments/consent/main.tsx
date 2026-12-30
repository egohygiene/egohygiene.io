import { createRoot } from "react-dom/client";
import { Consent, type Vendors } from "./Consent";
import { messages } from "./copy";
import { selectPolicy } from "./policy";
import "./style.css";

const vendors: Vendors = {
  analytics: { id: "Counter", load: () => import("./mock-analytics") },
  advertising: { id: "Showcase", load: () => import("./mock-advertising") },
  personalization: { id: "Palette", load: () => import("./mock-personalization") },
};

// Fixed, synthetic scenarios. No script URLs or consent decisions come from the URL.
const params = new URLSearchParams(location.search);
const lang = params.get("lang") === "es" ? "es" : "en";
const policy = selectPolicy(
  params.has("revision") ? 2 : 1,
  params.has("config") ? 2 : 1,
  params.has("unknown") ? undefined : "demo",
);
const evidence = params.has("unavailable")
  ? { verify: () => false, record: () => false }
  : undefined;
document.documentElement.lang = lang;
document.title = messages[lang].heading;
const root = document.getElementById("root");
if (root)
  createRoot(root).render(
    <Consent policy={policy} copy={messages[lang]} vendors={vendors} evidence={evidence} />,
  );
