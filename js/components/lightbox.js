/** Full-screen screenshot viewer. Click anywhere to close. */
export function createLightbox(dialog) {
  const image = dialog.querySelector("img");
  dialog.addEventListener("click", () => dialog.close());
  return {
    open(src, alt = "") {
      image.src = src;
      image.alt = alt;
      dialog.showModal();
    }
  };
}
