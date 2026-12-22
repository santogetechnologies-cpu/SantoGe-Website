// Address of a page's drawing. Kept apart from page-art.ts so the drawing engine never ships to the browser.

/** "system" is a second drawing for the same page, showing the service rather than the subject */
export const artSrc = (path: string, kind: "subject" | "system" = "subject") =>
  `/art${path.replace(/[?#].*$/, "").replace(/\/+$/, "")}${kind === "system" ? "--system" : ""}.svg`
