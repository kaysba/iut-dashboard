/* Pastille de rang, réutilisée partout : podium or / argent / bronze (avec icône), puis bleu. */
import { icon } from "../core/icons.js";

const ordinal = (n) => (n === 1 ? "1er" : `${n}e`);

export function rankPill(rang, total) {
  if (rang == null || !total) return "";
  const tier = rang <= 3 ? `r${rang}` : "rn";
  const mark = rang === 1 ? icon("trophy") : rang <= 3 ? icon("medal") : "";
  return `<span class="rank ${tier}" title="Rang ${rang} sur ${total}" aria-label="Rang : ${ordinal(rang)} sur ${total}">${mark}${ordinal(rang)} / ${total}</span>`;
}
