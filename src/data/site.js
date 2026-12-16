/**
 * Structural site data. Translatable copy lives in `src/i18n/content/`,
 * keyed by the values in `nav` and `skills`.
 */
export const site = {
  name: "John",
  handle: "johntheprime",
  url: "https://johntheprime.github.io",
  github: "https://github.com/johntheprime",
  copyrightYear: 2026,
  lastUpdated: "2026-12-14",
  nav: [
    { key: "home", path: "/" },
    { key: "projects", path: "/projects/" },
    { key: "tools", path: "/tools/" },
    { key: "downloads", path: "/downloads/" },
    { key: "about", path: "/about/" },
  ],
  skills: [
    {
      key: "languages",
      items: ["Python", "JavaScript", "Rust", "Kotlin", "Zig", "SQL"],
    },
    {
      key: "web",
      items: ["React", "Vue 3", "FastAPI", "Django", "Flask", "MySQL"],
    },
    {
      key: "tooling",
      items: ["Docker", "GitHub Actions", "Linux", "Vite"],
    },
    {
      key: "aiData",
      items: ["LLMs", "LangChain", "RAG", "Agentic frameworks"],
    },
  ],
};
