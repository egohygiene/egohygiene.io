const en = {
  heading: "Your privacy choices",
  description: "These optional demos run only after you agree. Change your mind here at any time.",
  purposes: "Choose what to allow",
  necessary: "Always on",
  storage: "Keep your choice in this browser tab.",
  analytics: "Analytics · Count sample visits",
  advertising: "Advertising · Show a sample offer",
  personalization: "Personalization · Try a different theme",
  disabled: "unavailable in this region",
  withdraw: "Use necessary only",
  accept: "Allow all available",
  save: "Save choices",
  initial: "Optional demos are off.",
  saved: "Your choices are saved for this tab.",
  withdrawn: "All optional demos are off.",
  blocked: "Cannot verify or save your choice. Optional demos are off.",
  review: "Please review your choices again. Optional demos are off.",
  failure: "Demo unavailable",
  policy: "Policy",
  configuration: "configuration",
  notice:
    "This private example uses simulated vendors. Each choice loads only the corresponding local scripts. Choosing necessary only stops all optional demos. A restored tab may remember your choice.",
};
export type Copy = Record<keyof typeof en, string>;

const es: Copy = {
  heading: "Tus opciones de privacidad",
  description:
    "Estas demostraciones solo se activan con tu permiso. Puedes cambiar de opinión aquí cuando quieras.",
  purposes: "Elige qué permitir",
  necessary: "Siempre activo",
  storage: "Guardar tu elección en esta pestaña.",
  analytics: "Análisis · Contar visitas de ejemplo",
  advertising: "Publicidad · Mostrar una oferta de ejemplo",
  personalization: "Personalización · Probar otro tema",
  disabled: "no disponible en esta región",
  withdraw: "Solo lo necesario",
  accept: "Permitir todo lo disponible",
  save: "Guardar opciones",
  initial: "Las demostraciones opcionales están desactivadas.",
  saved: "Guardamos tus opciones para esta pestaña.",
  withdrawn: "Todas las demostraciones opcionales están desactivadas.",
  blocked:
    "No podemos verificar o guardar tu elección. Las demostraciones opcionales están desactivadas.",
  review: "Revisa tus opciones de nuevo. Las demostraciones opcionales están desactivadas.",
  failure: "Demostración no disponible",
  policy: "Política",
  configuration: "configuración",
  notice:
    "Este ejemplo privado utiliza proveedores simulados. Cada elección carga solo los programas locales correspondientes. Si eliges solo lo necesario, se detienen las demostraciones opcionales. Al restaurar la pestaña se puede recordar tu elección.",
};
export const messages = { en, es };
