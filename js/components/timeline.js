import { el } from "../utils/dom.js";

/** Used for both Experience and Education. */
export function renderTimeline(container, items) {
  container.replaceChildren(
    ...items.map(
      ({  period,title,highlights,location,employmentType,workplaceType}) => el(
        "li",
        { class: "timeline__item" },
        el("time", { class: "timeline__period", text: period }),
        el("h3", { class: "timeline__title", text: title }),
        el("p",{ class: "timeline__meta",text: [location, employmentType, workplaceType]
      .filter(Boolean)
      .join(" · ")
  }
),
        el("ul", { class: "timeline__list" }, highlights.map((text) => el("li", { text })))
      )
    )
  );
}
