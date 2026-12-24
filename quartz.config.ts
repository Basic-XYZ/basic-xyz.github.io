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
          weights: [600, 700],
          includeItalic: false,
        },
        body: {
          name: "Noto Sans SC",
          weights: [400, 500, 700],
          includeItalic: false,
        },
        code: {
          name: "IBM Plex Mono",
          weights: [400, 500],
          includeItalic: false,
        },
      },
      colors: {
        lightMode: {
          light: "#f6f2ea",
          lightgray: "#e4ddd0",
          gray: "#8d867a",
          darkgray: "#2d333f",
          dark: "#1e2430",
          secondary: "#2e6f6d",
          tertiary: "#c84b31",
          highlight: "rgba(46, 111, 109, 0.1)",
          textHighlight: "rgba(200, 75, 49, 0.16)",
        },
        darkMode: {
          light: "#14181f",
          lightgray: "#272f3d",
          gray: "#7d8696",
          darkgray: "#d6d1c7",
          dark: "#f2ede4",
          secondary: "#6dbab5",
          tertiary: "#e07259",
          highlight: "rgba(109, 186, 181, 0.14)",
          textHighlight: "rgba(224, 114, 89, 0.22)",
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
