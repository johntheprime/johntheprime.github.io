export const site = {
  name: "John",
  handle: "johntheprime",
  role: "Software Engineer",
  url: "https://johntheprime.github.io",
  github: "https://github.com/johntheprime",
  tagline: "Local-first apps, browser tools, and language experiments.",
  description:
    "Software engineer building local-first apps, browser extensions, and developer tools. Explore original open-source projects, downloads, and free browser-based utilities.",
  copyrightYear: 2026,
  lastUpdated: "2026-12-14",
  nav: [
    { label: "Home", to: "/" },
    { label: "Projects", to: "/projects/" },
    { label: "Tools", to: "/tools/" },
    { label: "About", to: "/about/" },
  ],
  focus: [
    {
      title: "Local-first apps",
      description:
        "Android and desktop software that keeps user data on the device, works offline, and avoids unnecessary accounts.",
      tag: "Privacy",
    },
    {
      title: "Browser tools",
      description:
        "Small, focused Chrome and Edge extensions that export data, remove friction, and stay out of the way.",
      tag: "Extensions",
    },
    {
      title: "Systems and languages",
      description:
        "Interpreters, crawlers, and low-level experiments in Zig, Rust, and C-adjacent tooling.",
      tag: "Systems",
    },
    {
      title: "Web and data",
      description:
        "Python, React, Vue, and FastAPI services with an emphasis on readable code and useful documentation.",
      tag: "Web",
    },
  ],
  skills: [
    {
      label: "Languages",
      items: ["Python", "JavaScript", "Rust", "Kotlin", "Zig", "SQL"],
    },
    {
      label: "Web",
      items: ["React", "Vue 3", "FastAPI", "Django", "Flask", "MySQL"],
    },
    {
      label: "Tooling",
      items: ["Docker", "GitHub Actions", "Linux", "Vite"],
    },
    {
      label: "AI and data",
      items: ["LLMs", "LangChain", "RAG", "Agentic frameworks"],
    },
  ],
  principles: [
    {
      title: "Useful over clever",
      description:
        "Ship tools that solve a specific problem, then make the implementation readable enough to maintain.",
    },
    {
      title: "Private by default",
      description:
        "Keep data on the device. Avoid accounts, uploads, and analytics when the feature does not need them.",
    },
    {
      title: "Document the why",
      description:
        "Source notes, READMEs, and architecture docs are part of the product, not an afterthought.",
    },
  ],
};
