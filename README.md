# Sedra Barakat – Portfolio

A static portfolio site (HTML + CSS + JavaScript, no build step).

## Run it

Browsers block JavaScript modules on `file://` addresses, so don't double-click `index.html`. Use a local server:

- **VS Code:** install the *Live Server* extension, then click **Go Live**.
- **Terminal:** run `npx serve` in this folder (or `python3 -m http.server`).

## Folder map

```
index.html            Page markup only. Sections are empty containers filled by JS.
css/
  main.css            The only stylesheet linked from index.html (it @imports the rest, in order)
  base/               tokens.css (colours, fonts, sizes), reset.css, motion.css
  layout/             container, section headings, card grid, site header
  components/         buttons, chips, tones (colour palette), tone-card (shared card look), app-icon
  sections/           hero, about, skills, timeline, languages, contact, projects
  dialog/             project popup, feature rows with screenshots, screenshot viewer
js/
  main.js             Entry point: data in, rendered sections out
  data/               ALL the content. Edit text here.
    profile.js          name, links, about text, stats
    skills.js           skill cards (title, icon, colour tone, chips)
    experience.js  education.js
    languages.js        language cards (level, rating, colour tone)
    apps/               one file per project + index.js (card order)
  components/         One file per UI piece (skills.js, projects.js, appDialog.js, ...)
  utils/              dom.js (element helper), appStyle.js
assets/images/apps/   Logos and screenshots, one folder per app
```

## Common edits

| I want to...                         | Edit                                             |
| ------------------------------------ | ------------------------------------------------ |
| Change text, links, CV               | `js/data/profile.js`                             |
| Add / rename a skill or category     | `js/data/skills.js`                              |
| Change a skill card's colour         | `tone` in `skills.js`, palette in `css/components/tones.css` |
| Add a new colour tone                | Copy one `data-tone` line in `css/components/tones.css` |
| Add an icon                          | `js/components/icons.js`                         |
| Add a project                        | New file in `js/data/apps/`, then list it in `apps/index.js` |
| Change site-wide colours or fonts    | `css/base/tokens.css`                            |
