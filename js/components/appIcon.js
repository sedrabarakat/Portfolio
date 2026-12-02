import { el } from "../utils/dom.js";
import { gradientVars } from "../utils/appStyle.js";

/** An app's logo, or its initials on the app's gradient when it has no logo. Styled in css/components/app-icon.css. */
export function appIcon(app) {
  if (app.logo) {
    return el("div", { class: "app-icon app-icon--logo" }, el("img", { src: app.logo, alt: `${app.name} logo` }));
  }
  return el("div", { class: "app-icon", style: gradientVars(app), text: app.initials });
}
