/** The image URL, or null when it is missing or an Unsplash stock photo. */
export const realImage = (url) =>
  url && !url.includes("images.unsplash.com") ? url : null;

/** Text without emoji, so stored copy fits the plain visual style. */
export const plain = (text = "") =>
  text.replace(/\p{Extended_Pictographic}\uFE0F?/gu, "").trim();
