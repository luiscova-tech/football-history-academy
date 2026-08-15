export const typography = {
  displayFontFamily:
    "var(--font-oswald), 'Oswald', system-ui, sans-serif",
  fontFamily:
    "var(--font-inter), 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",

  h1: {
    fontSize: "1.875rem",
    fontWeight: 700,
    lineHeight: 1.2,
  },

  h2: {
    fontSize: "1.3125rem",
    fontWeight: 600,
    lineHeight: 1.3,
  },

  h3: {
    fontSize: "1.1875rem",
    fontWeight: 600,
    lineHeight: 1.35,
  },

  body: {
    fontSize: "0.90625rem",
    fontWeight: 400,
    lineHeight: 1.6,
  },

  caption: {
    fontSize: "0.8125rem",
    fontWeight: 400,
    lineHeight: 1.4,
  },
} as const;
