import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/Basic-XYZ",
      RSS: "/index.xml",
    },
  }),
}

const explorerSortFn = (a: { isFolder: boolean; slugSegment: string; displayName: string }, b: { isFolder: boolean; slugSegment: string; displayName: string }) => {
  const folderOrder: Record<string, number> = {
    cognitive: 1,
    agent: 2,
    projects: 3,
    notes: 4,
  }

  if (a.isFolder && b.isFolder) {
    const orderA = folderOrder[a.slugSegment] ?? 99
    const orderB = folderOrder[b.slugSegment] ?? 99
    if (orderA !== orderB) {
      return orderA - orderB
    }
    return a.displayName.localeCompare(b.displayName, "zh-CN", {
      numeric: true,
      sensitivity: "base",
    })
  }

  if (!a.isFolder && !b.isFolder) {
    return a.displayName.localeCompare(b.displayName, "zh-CN", {
      numeric: true,
      sensitivity: "base",
    })
  }

  return a.isFolder ? -1 : 1
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.TagList(),
      condition: (page) => page.fileData.slug !== "index",
    }),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer({
      folderDefaultState: "open",
      sortFn: explorerSortFn,
    }),
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer({
      folderDefaultState: "open",
      sortFn: explorerSortFn,
    }),
  ],
  right: [Component.Graph(), Component.Backlinks()],
}
