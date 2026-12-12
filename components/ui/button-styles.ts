const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-bold transition-all duration-200 focus-visible:outline-offset-4";

export const buttonStyles = {
  primary: `${base} bg-brand-blue text-white shadow-lg shadow-brand-blue/25 hover:bg-brand-red hover:shadow-brand-red/25`,
  accent: `${base} bg-linear-to-r from-brand-red to-brand-orange text-white shadow-lg shadow-brand-red/30 hover:brightness-110`,
  red: `${base} bg-brand-red text-white shadow-lg shadow-black/15 hover:bg-brand-orange`,
  whatsapp: `${base} bg-whatsapp text-white shadow-lg shadow-black/10 hover:brightness-95`,
  outlineLight: `${base} border-2 border-white/70 text-white hover:bg-white hover:text-brand-deep`,
  outline: `${base} border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white`,
};
