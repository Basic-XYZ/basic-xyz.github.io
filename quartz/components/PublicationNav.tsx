import { FullSlug, pathToRoot, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"

interface NavItem {
  label: string
  slug: FullSlug
  matchPrefix?: string
}

const NAV_ITEMS: NavItem[] = [
  { label: "首页", slug: "index" as FullSlug },
  { label: "认知拓展", slug: "cognitive/index" as FullSlug, matchPrefix: "cognitive" },
  { label: "研读文库", slug: "reading/index" as FullSlug, matchPrefix: "reading" },
  { label: "开源项目", slug: "projects/index" as FullSlug, matchPrefix: "projects" },
]

const PublicationNav: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const currentSlug = fileData.slug ?? ("index" as FullSlug)
  const baseDir = pathToRoot(currentSlug)

  const isActive = (item: NavItem) => {
    if (item.slug === "index") {
      return currentSlug === "index"
    }
    return Boolean(
      item.matchPrefix &&
        (currentSlug === item.matchPrefix || currentSlug.startsWith(`${item.matchPrefix}/`)),
    )
  }

  return (
    <div class={classNames(displayClass, "pub-nav-bar")}>
      <a class="pub-brand" href={baseDir}>
        {title}
      </a>
      <nav class="pub-nav-links" aria-label="主导航">
        {NAV_ITEMS.map((item) => {
          const href =
            item.slug === "index" ? baseDir : resolveRelative(currentSlug, item.slug)
          const active = isActive(item)
          return (
            <a
              class={active ? "pub-nav-link is-active" : "pub-nav-link"}
              href={href}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </a>
          )
        })}
      </nav>
    </div>
  )
}

PublicationNav.css = `
.pub-nav-bar {
  display: flex;
  align-items: center;
  gap: 2.25rem;
  min-width: 0;
  flex: 1 1 auto;
}

.pub-brand {
  font-family: var(--headerFont);
  font-size: 1.28rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--dark);
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
}

.pub-brand:hover {
  color: var(--tertiary);
}

.pub-nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  min-width: 0;
}

.pub-nav-link {
  position: relative;
  font-family: var(--bodyFont);
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--gray);
  text-decoration: none;
  white-space: nowrap;
  padding: 0.25rem 0;
  transition: color 0.16s ease;
}

.pub-nav-link:hover {
  color: var(--dark);
}

.pub-nav-link.is-active {
  color: var(--dark);
  font-weight: 600;
}

.pub-nav-link.is-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1.5px;
  background: var(--tertiary);
}

@media all and (max-width: 720px) {
  .pub-nav-bar {
    display: contents;
  }

  .pub-brand {
    order: 1;
    font-size: 1.15rem;
  }

  .pub-nav-links {
    order: 3;
    flex-basis: 100%;
    gap: 1.15rem;
    padding-top: 0.55rem;
    border-top: 1px solid var(--ed-border);
    overflow-x: auto;
    scrollbar-width: none;
  }

  .pub-nav-links::-webkit-scrollbar {
    display: none;
  }

  .pub-nav-link {
    font-size: 0.86rem;
  }
}
`

export default (() => PublicationNav) satisfies QuartzComponentConstructor
