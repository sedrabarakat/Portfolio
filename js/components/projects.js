import { el } from "../utils/dom.js";
import { gradientVars } from "../utils/appStyle.js";
import { chips } from "./chips.js";
import { icon } from "./icons.js";
import { appIcon } from "./appIcon.js";

// Cards show this many stack tags, then a "+N" tag for the rest.
const VISIBLE_TAGS = 3;

export function renderProjects(container, apps, onSelect) {
  container.replaceChildren(
    ...apps.map((app, index) => projectCard(app, onSelect, index))
  );
}

/**
 *   ┌──────────────────────────────┐
 *   │ [logo]  App name             │
 *   │         Category      date   │
 *   │ Short description...         │
 *   │ (chip) (chip) (chip) (+5)    │
 *   │ ──────────────────────────── │
 *   │ View details              →  │
 *   └──────────────────────────────┘
 */
function projectCard(app, onSelect,index) {
  const hiddenCount = app.stack.length - VISIBLE_TAGS;
  const tags = app.stack.slice(0, VISIBLE_TAGS);
  if (hiddenCount > 0) tags.push(`+${hiddenCount}`);

  return el(
    "button",
    {
    class: "tone-card project-card reveal",
    type: "button",
    style: {
    ...gradientVars(app),
    "--reveal-delay": `${index * 130}ms`,
    },
    onclick: () => onSelect(app),
},
    el(
      "header",
      { class: "project-card__head" },
      appIcon(app),
      el(
        "div",
        { class: "project-card__heading" },
        el("h3", { class: "project-card__title", text: app.name }),
        el("div", { class: "project-card__meta" },

        el("p", {
        class: "project-card__category",
        text: app.category
        }),

       ...(app.year? [
           el("span", {
           class: "project-card__year chip",
           text: app.year
             })
                     ]
  : [])
)
      )
    ),
    el("p", { class: "project-card__summary", text: app.short || app.summary }),
    chips(tags),
    el("span", { class: "project-card__more" }, "View details", icon("arrow"))
  );
}
