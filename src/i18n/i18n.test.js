import { describe, expect, it } from "vitest";
import { projects } from "../data/projects";
import { tools } from "../data/tools";
import {
  dictionaries,
  getContent,
  interpolate,
  localizeProject,
  localizeTool,
} from "./index";
import {
  getAlternateLinks,
  getLocaleFromPath,
  getLocaleSwitchPath,
  localizePath,
  locales,
  stripLocalePrefix,
} from "./locales";

function summarize(node, path = "", summary = new Map()) {
  if (Array.isArray(node)) {
    const entry = summary.get(path) ?? { types: new Set(), strings: [], lengths: new Set() };
    entry.types.add("array");
    entry.lengths.add(node.length);
    summary.set(path, entry);

    node.forEach((item) => summarize(item, `${path}[]`, summary));
    return summary;
  }

  if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      summarize(value, path ? `${path}.${key}` : key, summary);
    }
    return summary;
  }

  const entry = summary.get(path) ?? { types: new Set(), strings: [], lengths: new Set() };
  entry.types.add(typeof node);
  if (typeof node === "string") entry.strings.push(node);
  summary.set(path, entry);
  return summary;
}

const english = summarize(dictionaries.en);

function placeholders(value) {
  return [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
}

describe("locale dictionary parity", () => {
  for (const locale of locales) {
    describe(locale.code, () => {
      const summary = summarize(dictionaries[locale.code]);

      it("has the same keys and value types as English", () => {
        expect([...summary.keys()].sort()).toEqual([...english.keys()].sort());

        for (const [path, entry] of summary) {
          const source = english.get(path);
          expect(source, `${path} is missing from English`).toBeDefined();
          expect([...entry.types].sort(), path).toEqual(
            [...source.types].sort(),
          );
        }
      });

      it("keeps every string non-empty and placeholder-compatible", () => {
        for (const [path, entry] of summary) {
          for (const value of entry.strings) {
            expect(value.trim(), `${path} is empty`).not.toBe("");
          }

          const localizedPlaceholders = new Set(
            entry.strings.flatMap((value) => placeholders(value)),
          );
          const englishPlaceholders = new Set(
            english.get(path).strings.flatMap((value) => placeholders(value)),
          );

          expect([...localizedPlaceholders].sort(), path).toEqual(
            [...englishPlaceholders].sort(),
          );
        }
      });

      it("keeps collection sizes aligned", () => {
        for (const [path, entry] of summary) {
          if (!entry.lengths.size) continue;
          if (/^projects\.[^.]+\.description$/.test(path)) continue;
          expect([...entry.lengths], path).toEqual([
            ...english.get(path).lengths,
          ]);
        }
      });

      it("covers every project and tool", () => {
        const content = dictionaries[locale.code];
        expect(Object.keys(content.projects).sort()).toEqual(
          projects.map((project) => project.slug).sort(),
        );
        expect(Object.keys(content.tools).sort()).toEqual(
          tools.map((tool) => tool.slug).sort(),
        );
      });
    });
  }

  it("falls back to English for unknown locales", () => {
    expect(getContent("xx")).toBe(dictionaries.en);
  });
});

describe("localization helpers", () => {
  it("interpolates named placeholders", () => {
    expect(interpolate("Hi {name}, {count} left", { name: "John", count: 2 })).toBe(
      "Hi John, 2 left",
    );
    expect(interpolate("{missing}", {})).toBe("{missing}");
  });

  it("merges project and tool copy into structural data", () => {
    const content = dictionaries.de;
    const project = localizeProject(projects[0], content);
    expect(project.tagline).toBe(content.projects["pocket-weibo"].tagline);
    expect(project.repo).toBe(projects[0].repo);

    const tool = localizeTool(tools[0], content);
    expect(tool.name).toBe(content.tools["qr-generator"].name);
    expect(tool.path).toBe(tools[0].path);
  });
});

describe("locale paths", () => {
  it("keeps English unprefixed and prefixes every other locale", () => {
    expect(localizePath("/projects/", "en")).toBe("/projects/");
    expect(localizePath("/projects/", "fr")).toBe("/fr/projects/");
    expect(localizePath("/", "zh-Hans")).toBe("/zh-Hans/");
  });

  it("detects and strips locale prefixes", () => {
    expect(getLocaleFromPath("/de/tools/qr-generator/")).toBe("de");
    expect(getLocaleFromPath("/tools/qr-generator/")).toBe("en");
    expect(getLocaleFromPath("/unknown/page/")).toBe("en");
    expect(stripLocalePrefix("/zh-Hant/about/")).toBe("/about/");
    expect(stripLocalePrefix("/about/")).toBe("/about/");
  });

  it("switches locales without losing the current page", () => {
    expect(getLocaleSwitchPath("/projects/zpython/", "it")).toBe(
      "/it/projects/zpython/",
    );
    expect(getLocaleSwitchPath("/es/tools/", "en")).toBe("/tools/");
  });

  it("lists every alternate plus x-default", () => {
    const links = getAlternateLinks("/projects/zpython/");
    expect(links).toHaveLength(locales.length + 1);
    expect(links.at(-1)).toEqual({
      code: "x-default",
      hreflang: "x-default",
      href: "/projects/zpython/",
    });
    expect(links.find((link) => link.code === "zh-Hans").href).toBe(
      "/zh-Hans/projects/zpython/",
    );
  });

  it("keeps native endonyms for the language switcher", () => {
    expect(locales.map((locale) => locale.label)).toEqual([
      "English",
      "简体中文",
      "繁體中文",
      "Français",
      "Italiano",
      "Deutsch",
      "Español",
    ]);
  });
});
