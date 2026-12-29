import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Basic-XYZ",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "zh-CN",
    baseUrl: "basic-xyz.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: {
          name: "Noto Serif SC",
          weights: [500, 600, 700],
          includeItalic: false,
        },
        body: {
          name: "Noto Sans SC",
          weights: [400, 500, 600, 700],
          includeItalic: false,
        },
        code: {
          name: "IBM Plex Mono",
          weights: [400, 500, 600],
          includeItalic: false,
        },
      },
      colors: {
        lightMode: {
          light: "#faf9f7",
          lightgray: "#e6e4df",
          gray: "#6e7078",
          darkgray: "#2b2d33",
          dark: "#141518",
          secondary: "#141518",
          tertiary: "#c43e29",
          highlight: "rgba(20, 21, 24, 0.05)",
          textHighlight: "rgba(196, 62, 41, 0.14)",
        },
        darkMode: {
          light: "#111214",
          lightgray: "#26282e",
          gray: "#8c8e96",
          darkgray: "#d1d0cb",
          dark: "#f0efea",
          secondary: "#f0efea",
          tertiary: "#e66e58",
          highlight: "rgba(240, 239, 234, 0.08)",
          textHighlight: "rgba(230, 110, 88, 0.2)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Commented out to keep CJK builds fast and deterministic without build-time font fetches
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
