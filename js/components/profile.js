import { el, $ } from "../utils/dom.js";

const LINK_TARGETS = {
  github: (profile) => profile.github,
  linkedin: (profile) => profile.linkedin,
  email: (profile) => `mailto:${profile.email}`,
  cv: (profile) => profile.cv.url
};
/** Shows every [data-link] element that has a URL in the profile data. */
export function bindProfileLinks(profile) {
  document.querySelectorAll("[data-link]").forEach((link) => {
    const kind = link.dataset.link;
    const url = LINK_TARGETS[kind]?.(profile);
    if (!url) return;
    link.href = url;
    if (kind === "cv") link.download = profile.cv.filename;
    link.hidden = false;
  });
}
/** Header avatar: the photo if there is one, otherwise the initials. */
export function renderAvatar(profile) {
  const avatar = $("#avatar");
  avatar.replaceChildren(
    profile.photo ? el("img", { src: profile.photo, alt: profile.name }) : profile.initials
  );
}
