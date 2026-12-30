import { FullSlug, joinSegments, pathToRoot, resolveRelative } from "../util/path"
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

  const brandIconSrc = joinSegments(baseDir, "static/brand-eclipse.webp")

  return (
    <div class={classNames(displayClass, "pub-nav-bar")}>
      <a class="pub-brand-slot" href={baseDir} aria-label={`${title} 首页`}>
        <span class="pub-brand-glyph">
          <img src={brandIconSrc} alt="" width="30" height="30" />
        </span>
        <span class="pub-brand-issue">ISSUE 04</span>
      </a>

      <a class="pub-masthead" href={baseDir} aria-label={title}>
        <span>BASIC</span>
        <span class="pub-masthead-slash" aria-hidden="true">
          /
        </span>
        <span>XYZ</span>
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
  display: contents;
}

.pub-brand-slot {
  grid-column: 1;
  grid-row: 1;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--ed-muted);
  transition: color 0.18s ease;
}

.pub-brand-slot:hover {
  color: var(--ed-ink);
}

.pub-brand-glyph {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid var(--ed-border-strong);
  background: #000000;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
  flex-shrink: 0;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.pub-brand-glyph img {
  width: 100%;
  height: 100%;
  margin: 0;
  border-radius: 0;
  object-fit: cover;
  display: block;
}

.pub-brand-slot:hover .pub-brand-glyph {
  border-color: var(--ed-accent);
  transform: scale(1.04);
}

.pub-brand-issue {
  font-family: var(--codeFont);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ed-muted);
  white-space: nowrap;
}

.pub-masthead {
  grid-column: 2;
  grid-row: 1;
  justify-self: center;
  display: inline-flex;
  align-items: baseline;
  gap: 0.08em;
  font-family: var(--bodyFont);
  font-size: 1.24rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ed-ink);
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 0.18s ease;
}

.pub-masthead:hover {
  color: var(--ed-ink);
  opacity: 0.86;
}

.pub-masthead-slash {
  color: var(--ed-accent);
  font-weight: 600;
  margin: 0 0.04em;
}

.pub-nav-links {
  grid-column: 1 / -1;
  grid-row: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2.15rem;
  padding-top: 0.85rem;
  margin-top: 0.9rem;
  border-top: 1px solid var(--ed-border);
  min-width: 0;
}

.pub-nav-link {
  position: relative;
  font-family: var(--bodyFont);
  font-size: 0.88rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--ed-muted);
  text-decoration: none;
  white-space: nowrap;
  padding: 0.25rem 0.1rem 0.8rem;
  transition: color 0.18s ease;
}

.pub-nav-link:hover {
  color: var(--ed-ink);
}

.pub-nav-link.is-active {
  color: var(--ed-ink);
  font-weight: 600;
}

.pub-nav-link.is-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--ed-ink);
}

@media all and (max-width: 720px) {
  .pub-brand-slot {
    display: none;
  }

  .pub-masthead {
    grid-column: 1;
    justify-self: start;
    font-size: 1.06rem;
    letter-spacing: 0.12em;
  }

  .pub-nav-links {
    justify-content: flex-start;
    gap: 1.4rem;
    padding-top: 0.65rem;
    margin-top: 0.65rem;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .pub-nav-links::-webkit-scrollbar {
    display: none;
  }

  .pub-nav-link {
    font-size: 0.85rem;
    padding: 0.2rem 0 0.65rem;
  }
}
`

export default (() => PublicationNav) satisfies QuartzComponentConstructor
