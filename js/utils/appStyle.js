/**
 * Turns an app's two gradient colours into CSS custom properties,
 * so css/sections/projects.css and css/dialog/app-dialog.css can use var(--from) and var(--to).
 */
export const gradientVars = ({ gradient: [from, to] }) => ({ "--from": from, "--to": to });
