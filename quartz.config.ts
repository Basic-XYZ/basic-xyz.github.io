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
          light: "#f7f7f5",
          lightgray: "#e4e5e2",
          gray: "#696e75",
          darkgray: "#26292e",
          dark: "#0d0e10",
          secondary: "#0d0e10",
          tertiary: "#435c50",
          highlight: "rgba(13, 14, 16, 0.05)",
          textHighlight: "rgba(67, 92, 80, 0.16)",
        },
        darkMode: {
          light: "#060708",
          lightgray: "#1c1f23",
          gray: "#868c95",
          darkgray: "#d6dae0",
          dark: "#ffffff",
          secondary: "#ffffff",
          tertiary: "#7fa090",
          highlight: "rgba(255, 255, 255, 0.06)",
          textHighlight: "rgba(127, 160, 144, 0.22)",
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
