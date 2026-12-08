import { el } from "../utils/dom.js";
import { icon } from "./icons.js";

const MAX_RATING = 5;

/** Language cards. Pressing one fills it with colour; pressing it again, or another card, moves or clears the fill. */
export function renderLanguages(container, languages) {
  container.replaceChildren(
    ...languages.map((language, index) =>
      languageCard(language, container, index)
    )
  );
}

/**
 *   ┌──────────────────────────────┐
 *   │ [icon]  Language             │
 *   │         Level                │
 *   │ ▬▬▬▬ ▬▬▬▬ ▬▬▬▬ ▬▬▬▬ ▬▬▬▬     │
 *   └──────────────────────────────┘
 */
function languageCard({ name, level, tone, rating }, container,index) {
  const card = el(
    "div",
    {
       class: "tone-card language-card reveal",
  "data-tone": tone,
  tabindex: "0",
  role: "button",
  "aria-pressed": "false",
  style: {
    "--reveal-delay": `${index * 120}ms`,
  },
    },
    el(
      "div",
      { class: "language-card__head" },
      el("span", { class: "tone-card__icon" }, icon("languages")),
      el(
        "div",
        {},
        el("h3", { class: "language-card__name", text: name }),
        el("p", { class: "language-card__level", text: level })
      )
    ),
    meter(rating)
  );

  const select = () => {
    container.querySelectorAll(".language-card").forEach((other) => {
      const isSelected = other === card && !other.classList.contains("is-selected");
      other.classList.toggle("is-selected", isSelected);
      other.setAttribute("aria-pressed", String(isSelected));
    });
  };

  card.addEventListener("click", select);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      select();
    }
  });

  return card;
}

/** Five bars, the first `rating` of them lit. */
function meter(rating) {
  const bars = Array.from({ length: MAX_RATING }, (_, index) =>
    el("span", { class: index < rating ? "language-card__bar is-on" : "language-card__bar" })
  );
  return el("div", { class: "language-card__meter", role: "img", "aria-label": `${rating} out of ${MAX_RATING}` }, bars);
}
