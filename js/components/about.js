import { el } from "../utils/dom.js";


export function renderAbout(container, { about, stats }) {
  container.replaceChildren(
    ...about.map((text, index) =>
      el("p", {
        class: "about__text reveal",
        text,
        style: {
          "--reveal-delay": `${index * 120}ms`,
        },
      })
    ),

    el(
      "div",
      {
        class: "stats reveal",
        style: {
          "--reveal-delay": `${about.length * 120}ms`,
        },
      },
      stats.map(({ value, label }) =>
        el(
          "div",
          { class: "stat" },
          el("strong", { class: "stat__value", text: value }),
          el("span", { class: "stat__label", text: label })
        )
      )
    )
  );
}

