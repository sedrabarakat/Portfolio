import { el } from "../utils/dom.js";
import { chips } from "./chips.js";
import { appIcon } from "./appIcon.js";

/** The project details popup. Returns { open(app) }. */
export function createAppDialog(dialog, lightbox) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
    const image = event.target.closest?.(".screenshot img");
    if (image) lightbox.open(image.src, image.alt);
  });
  return {
    open(app) {
      dialog.replaceChildren(...[header(app, () => dialog.close()), storeButtons(app), body(app)].filter(Boolean));
      dialog.scrollTop = 0;
      dialog.showModal();
    }
  };
}

function header(app, onClose) {
  return el(
    "div",
    { class: "app-dialog__head" },
    appIcon(app),
    el(
      "div",
      {},
      el("h2", { class: "app-dialog__title", id: "app-dialog-title", text: app.name }),
      el("p", { class: "app-dialog__meta", text: `${app.category} · ${app.role.title}` })
    ),
    el("button", { class: "app-dialog__close", type: "button", "aria-label": "Close", onclick: onClose, text: "×" })
  );
}

function storeButtons({ stores }) {
  if (stores.length === 0) return null;
  return el(
    "div",
    { class: "app-dialog__stores" },
    stores.map(
      ({ label, url }) => el("a", { class: "btn btn--store", href: url, target: "_blank", rel: "noopener", text: label })
    )
  );
}

function body(app) {
  return el(
    "div",
    { class: "app-dialog__body" },
    section("About", el("p", { text: app.summary })),
    section("My role", el("div", {}, el("p", {}, el("strong", { text: `${app.role.title}.` })), el("ul", { class: "role-list" }, app.role.bullets.map((item) => el("li", { text: item }))))),
    section("Tech stack", chips(app.stack)),
    section("Key features", featureList(app)),
    section("Availability", el("p", { text: app.availability }))
  );
}

function section(title, content) {
  return el("section", { class: "app-dialog__section" }, el("h3", { class: "app-dialog__section-title", text: title }), content);
}

function featureList(app) {
  if (!app.features.some((feature) => feature.group)) {
    return el("div", { class: "features" }, app.features.map((feature) => featureRow(app, feature)));
  }
  const groups = [];
  for (const feature of app.features) {
    let group = groups.find((entry) => entry.name === feature.group);
    if (!group) groups.push(group = { name: feature.group, features: [] });
    group.features.push(feature);
  }
  return el(
    "div",
    { class: "feature-groups" },
    groups.map(
      ({ name, features }) => el(
        "div",
        { class: "feature-group" },
        name && el("h4", { class: "feature-group__title", text: name }),
        el("div", { class: "features" }, features.map((feature) => featureRow(app, feature)))
      )
    )
  );
}

function featureRow(app, { title, description, screenshots = [] }) {
  const hasCaptions = screenshots.some((shot) => typeof shot !== "string");
  const shots = screenshots.length ? screenshots.map((shot) => screenshotNode(app, title, shot)) : [el("div", { class: "screenshot screenshot--empty", text: "Screenshot coming soon" })];
  const layout = hasCaptions ? "feature feature--grid" : screenshots.length > 1 ? "feature feature--multi" : "feature";
  return el(
    "div",
    { class: layout },
    el("div", { class: "feature__shots", style: hasCaptions ? { "--cols": String(Math.min(screenshots.length, 4)) } : null }, shots),
    el("div", { class: "feature__body" }, el("h4", { class: "feature__title", text: title }), description && el("p", { class: "feature__text", text: description }))
  );
}

function screenshotNode(app, title, shot) {
  const src = typeof shot === "string" ? shot : shot.src;
  const caption = typeof shot === "string" ? "" : shot.caption;
  const frame = el("div", { class: "screenshot" }, el("img", { src, alt: `${app.name} - ${title}${caption ? " - " + caption : ""}` }));
  return caption ? el("figure", { class: "shot" }, frame, el("figcaption", { text: caption })) : frame;
}
