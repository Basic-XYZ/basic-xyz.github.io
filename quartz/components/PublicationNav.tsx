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
  { label: "笔记与随笔", slug: "notes/index" as FullSlug, matchPrefix: "notes" },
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
          <img src={brandIconSrc} alt="" width="34" height="34" />
        </span>
      </a>

      <a class="pub-masthead" href={baseDir} aria-label={title}>
        <span class="pub-masthead-row">
          <span class="pub-masthead-wing" aria-hidden="true"></span>
          <span class="pub-masthead-name">{title}</span>
          <span class="pub-masthead-wing" aria-hidden="true"></span>
        </span>
        <span class="pub-masthead-sub">Essays, Reading &amp; Open Source</span>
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
  text-decoration: none;
}

.pub-brand-glyph {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #000000;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 0;
  flex-shrink: 0;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease;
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
  transform: scale(1.06);
  opacity: 0.9;
}

.pub-masthead {
  grid-column: 2;
  grid-row: 1;
  justify-self: center;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.34rem;
  color: var(--ed-ink);
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 0.18s ease;
}

.pub-masthead-row {
  display: inline-flex;
  align-items: center;
  gap: 1.15rem;
}

.pub-masthead-wing {
  width: 56px;
  height: 1px;
  background: var(--ed-border-strong);
  flex-shrink: 0;
  transition: width 0.24s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.18s ease;
}

.pub-masthead-name {
  font-family: var(--artFont, "Instrument Serif", "Cormorant Garamond", Georgia, serif);
  font-style: italic;
  font-size: 2.35rem;
  font-weight: 400;
  line-height: 0.94;
  letter-spacing: 0.06em;
  padding-right: 0.06em;
  color: var(--ed-ink);
}

.pub-masthead-sub {
  font-family: var(--artFont, "Instrument Serif", "Cormorant Garamond", Georgia, serif);
  font-style: italic;
  font-size: 0.88rem;
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: 0.07em;
  color: var(--ed-muted);
}

.pub-masthead:hover {
  color: var(--ed-ink);
}

.pub-masthead:hover .pub-masthead-wing {
  width: 64px;
  background: var(--ed-muted);
}

.pub-masthead:hover .pub-masthead-name {
  opacity: 0.86;
}

.pub-nav-links {
  grid-column: 1 / -1;
  grid-row: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2.25rem;
  padding-top: 0.85rem;
  margin-top: 0.75rem;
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
  padding: 0.2rem 0.1rem 0.82rem;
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
    grid-column: 1;
    justify-self: start;
  }

  .pub-brand-glyph {
    width: 28px;
    height: 28px;
  }

  .pub-masthead {
    grid-column: 2;
    justify-self: center;
    gap: 0.22rem;
  }

  .pub-masthead-row {
    gap: 0.7rem;
  }

  .pub-masthead-wing {
    width: 24px;
  }

  .pub-masthead-name {
    font-size: 1.85rem;
  }

  .pub-masthead-sub {
    font-size: 0.74rem;
    letter-spacing: 0.05em;
  }

  .pub-nav-links {
    justify-content: space-between;
    gap: 0.85rem;
    padding-top: 0.65rem;
    margin-top: 0.6rem;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .pub-nav-links::-webkit-scrollbar {
    display: none;
  }

  .pub-nav-link {
    font-size: 0.83rem;
    padding: 0.2rem 0 0.68rem;
  }
}
`

export default (() => PublicationNav) satisfies QuartzComponentConstructor
