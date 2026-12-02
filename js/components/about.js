import { el } from "../utils/dom.js";

export function renderAbout(container, { about, stats }) {
  container.replaceChildren(
    ...about.map((text) => el("p", { class: "about__text", text })),
    el(
      "div",
      { class: "stats" },
      stats.map(
        ({ value, label }) => el("div", { class: "stat" }, el("strong", { class: "stat__value", text: value }), el("span", { class: "stat__label", text: label }))
      )
    )
  );
}
