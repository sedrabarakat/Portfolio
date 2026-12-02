// Shown only when index.html is opened by double-clicking it (a file:// address).
// ES modules need a web server, so tell the visitor how to start one.
if (location.protocol === "file:") {
  const notice = document.createElement("p");
  notice.textContent = "This site needs a local web server. In VS Code, install “Live Server” and click “Go Live”, or run “npx serve” in this folder.";
  notice.style.cssText = "margin:0;padding:14px 20px;background:#b45309;color:#fff;font:600 15px system-ui,sans-serif;text-align:center";
  document.addEventListener("DOMContentLoaded", () => document.body.prepend(notice));
}
