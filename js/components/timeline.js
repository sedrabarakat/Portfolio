import { el } from "../utils/dom.js";



export function renderTimeline(container, items) {
  container.replaceChildren(
    ...items.map(
      (
        {
          period,
          title,
          highlights,
          location,
          employmentType,
          workplaceType,
        },
        index
      ) => {
        const metaItems = [
          location,
          employmentType,
          workplaceType,
        ].filter(Boolean);

        return el(
          "li",
          {
            class: "timeline__item reveal",
            style: {
              "--reveal-delay": `${index * 150}ms`,
            },
          },

          el("time", {
            class: "timeline__period",
            text: period,
          }),

          el("h3", {
            class: "timeline__title",
            text: title,
          }),

          ...(metaItems.length
            ? [
                el(
                  "div",
                  { class: "timeline__tags" },
                  ...metaItems.map((item) =>
                    el("span", {
                      class: "timeline__tag",
                      text: item,
                    })
                  )
                ),
              ]
            : []),

          el(
            "ul",
            { class: "timeline__list" },
            ...highlights.map((text) =>
              el("li", { text })
            )
          )
        );
      }
    )
  );
}


