import { el } from "../utils/dom.js";

/** A wrapping row of small tags. Each chip gets --i (its position) so animations can be staggered. */
export function chips(labels) {
  return el(
    "div",
    { class: "chips" },
    labels.map((label, index) => el("span", { class: "chip", style: { "--i": index }, text: label }))
  );
}
