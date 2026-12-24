// GitHub Pages serves the site under /portfolio; the deploy workflow sets this, and it is empty on localhost.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
