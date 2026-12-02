/**
 * Tiny element builder:  el("div", { class: "card", onclick: fn }, child, child...)
 *
 * Special props: class, text (textContent), style (object of CSS properties, custom properties allowed),
 * and any on* handler. Everything else becomes an attribute. null/false props and children are skipped.
 */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (name === "class") node.className = value;
    else if (name === "text") node.textContent = value;
    else if (name === "style") {
      for (const [property, cssValue] of Object.entries(value)) node.style.setProperty(property, cssValue);
    } else if (name.startsWith("on")) node.addEventListener(name.slice(2), value);
    else node.setAttribute(name, value === true ? "" : value);
  }
  node.append(...children.flat().filter((child) => child != null && child !== false && child !== ""));
  return node;
}
/** document.querySelector shortcut. */
export const $ = (selector, root = document) => root.querySelector(selector);
