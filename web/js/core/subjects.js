/* Couleurs par matière et par UE.
   Matières et couleurs de secours viennent des réglages (via /api/me), premier motif qui correspond : l'ordre compte.
   Une couleur de la palette (tokens.css, valeur claire de repli) est rendue par sa variable : elle suit alors le thème. */
import { esc } from "./dom.js";
import { state } from "./state.js";

// Palette des UE et des matières : nom de la teinte → valeur claire de repli dans tokens.css (même ordre).
export const PALETTE = {
  bleu: "#647EBC", violet: "#8873B4", sarcelle: "#0D9298", magenta: "#A26A9D",
  vert: "#6C8C4A", azur: "#358AB2", emeraude: "#3A9371",
};
const HUES = Object.keys(PALETTE);
const BY_HEX = Object.fromEntries(Object.entries(PALETTE).map(([k, v]) => [v, k]));
const DEFAULT_FALLBACK = PALETTE.bleu;
const paint = (hex) => (BY_HEX[String(hex).toUpperCase()] ? `var(--t-${BY_HEX[String(hex).toUpperCase()]})` : hex);
let subjectCache = { me: null, list: [], fallback: [DEFAULT_FALLBACK] };

function subjectConfig() {
  const me = state.me || {};
  if (subjectCache.me !== me) {
    const list = [];
    for (const m of me.matieres || []) {
      try { list.push({ re: new RegExp(m.motif), name: m.nom, color: paint(m.couleur) }); }
      catch (e) { console.error(`Motif de matière invalide « ${m.motif} » :`, e.message); }
    }
    const fallback = ((me.couleursSecours || []).length ? me.couleursSecours : [DEFAULT_FALLBACK]).map(paint);
    subjectCache = { me, list, fallback };
  }
  return subjectCache;
}

const norm = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function subjectOf(...texts) {
  const { list, fallback } = subjectConfig();
  const t = norm(texts.join(" "));
  const hit = list.find((x) => x.re.test(t));
  if (hit) return hit;
  const code = (t.match(/\br\d\.\d+/) || [t])[0];
  let h = 0;
  for (const c of code) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { name: "", color: fallback[h % fallback.length] };
}

export const subjStyle = (sub) => `--sc:${sub.color}`;
export const subjTag = (sub, label) => `<span class="tag subj" style="${subjStyle(sub)}">${esc(label || sub.name)}</span>`;

// Teinte de la i-ième UE : plein (barre, point), foncé (texte), clair (fond).
export function ueStyle(i) {
  const h = HUES[i % HUES.length];
  return `--u:var(--t-${h});--u-ink:var(--t-${h}-ink);--u-tint:var(--t-${h}-tint)`;
}
