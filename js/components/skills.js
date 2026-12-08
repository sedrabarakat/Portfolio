import { el } from "../utils/dom.js";
import { chips } from "./chips.js";
import { icon } from "./icons.js";

export function renderSkills(container, skills) {
  container.replaceChildren(
    ...skills.map((skill, index) => skillCard(skill, index))
  );
}

/**
 * One skill category:
 *
 *   ┌──────────────────────────────┐
 *   │ [icon]  Title                │
 *   │         5 skills             │
 *   │ (chip) (chip) (chip) ...     │
 *   └──────────────────────────────┘
 */
function skillCard({ title, icon: iconName, tone, items }, index) {
  const card = el(
    "article",
    { class: "tone-card skill-card reveal", "data-tone": tone, tabindex: "0" , style: {
      "--reveal-delay": `${index * 100}ms`,
    },},
    el(
      "header",
      { class: "skill-card__head" },
      el("span", { class: "tone-card__icon" }, icon(iconName)),
      el(
        "div",
        { class: "skill-card__heading" },
        el("h3", { class: "skill-card__title", text: title }),
        el("p", { class: "skill-card__count", text: items.length === 1 ? "1 skill" : `${items.length} skills` })
      )
    ),
    chips(items)
  );

  addPressAnimation(card);
  return card;
}

/** Replays the pop / shine / chip-jump animation (css/sections/skills.css) on click or Enter/Space. */
function addPressAnimation(card) {
  const replay = () => {
    card.classList.remove("is-popping");
    void card.offsetWidth; // forces a reflow so the animation can restart
    card.classList.add("is-popping");
  };

  card.addEventListener("click", replay);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      replay();
    }
  });
}
