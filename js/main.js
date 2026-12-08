// Entry point: takes the data in js/data/ and renders each section of index.html.

import { $ } from "./utils/dom.js";

import { profile } from "./data/profile.js";
import { skills } from "./data/skills.js";
import { experience } from "./data/experience.js";
import { education } from "./data/education.js";
import { languages } from "./data/languages.js";
import { apps } from "./data/apps/index.js";

import { bindProfileLinks, renderAvatar } from "./components/profile.js";
import { renderAbout } from "./components/about.js";
import { renderSkills } from "./components/skills.js";
import { renderTimeline } from "./components/timeline.js";
import { renderLanguages } from "./components/languages.js";
import { renderProjects } from "./components/projects.js";
import { createLightbox } from "./components/lightbox.js";
import { createAppDialog } from "./components/appDialog.js";
import { startNetworkBackground } from "./components/networkBackground.js";
import { initScrollReveal } from "./utils/scrollReveal.js";

bindProfileLinks(profile);
renderAvatar(profile);

renderAbout($("#about-content"), profile);
renderSkills($("#skills-grid"), skills);
renderTimeline($("#experience-list"), experience);
renderTimeline($("#education-list"), education);
renderLanguages($("#languages-grid"), languages);

const lightbox = createLightbox($("#lightbox"));
const appDialog = createAppDialog($("#app-dialog"), lightbox);
renderProjects($("#projects-grid"), apps, appDialog.open);

startNetworkBackground($("#network-canvas"));

const menuToggle = $("#menu-toggle");
const siteNav = $("#site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

renderProjects($("#projects-grid"), apps, appDialog.open);

initScrollReveal();

startNetworkBackground($("#network-canvas"));
