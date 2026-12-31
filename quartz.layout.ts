import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

const isArticlePage = (page: { fileData: { slug?: string } }) => {
  const slug = page.fileData.slug ?? ""
  return slug !== "index" && !slug.endsWith("/index")
}

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.PublicationNav(),
    Component.Flex({
      components: [
        { Component: Component.Search() },
        { Component: Component.Darkmode() },
      ],
      gap: "0.75rem",
    }),
  ],
  afterBody: [Component.BackToTop(), Component.ImageLightbox()],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/Basic-XYZ",
    },
  }),
}

// components for pages that display a single page (e.g. homepage or an essay)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs({
        rootName: "首页",
        spacerSymbol: "/",
        showCurrentPage: false,
      }),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta({
        showComma: false,
      }),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.TagList(),
      condition: isArticlePage,
    }),
  ],
  left: [],
  right: [
    Component.ConditionalRender({
      component: Component.DesktopOnly(Component.TableOfContents()),
      condition: isArticlePage,
    }),
    Component.ConditionalRender({
      component: Component.Backlinks(),
      condition: isArticlePage,
    }),
  ],
}

// components for pages that display lists of pages (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.ArticleTitle()],
  left: [],
  right: [],
}
