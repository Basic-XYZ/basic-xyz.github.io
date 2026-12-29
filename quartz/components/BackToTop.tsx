// @ts-ignore
import script from "./scripts/backtotop.inline"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const BackToTop: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <button
      id="pub-back-to-top"
      type="button"
      class={classNames(displayClass, "pub-back-to-top")}
      aria-label="回到顶部"
      title="回到顶部"
      aria-hidden="true"
      tabIndex={-1}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M8 13V3.5M8 3.5L3.75 7.75M8 3.5L12.25 7.75"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  )
}

BackToTop.afterDOMLoaded = script
BackToTop.css = `
.pub-back-to-top {
  position: fixed;
  right: 1.75rem;
  bottom: 1.75rem;
  z-index: 60;
  width: 38px;
  height: 38px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  border: 1px solid var(--ed-border-strong, rgba(20, 21, 24, 0.24));
  background: color-mix(in srgb, var(--ed-surface, #ffffff) 88%, transparent);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: var(--ed-ink, #141518);
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transform: translateY(8px);
  transition:
    opacity 0.18s ease,
    transform 0.18s ease,
    border-color 0.16s ease,
    color 0.16s ease;
}

.pub-back-to-top.is-visible {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.pub-back-to-top:hover {
  border-color: var(--ed-red, #c43e29);
  color: var(--ed-red, #c43e29);
  transform: translateY(-2px);
}

.pub-back-to-top:focus-visible {
  outline: 2px solid var(--ed-red, #c43e29);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .pub-back-to-top {
    transition: opacity 0.12s ease, border-color 0.12s ease, color 0.12s ease;
    transform: none;
  }
  .pub-back-to-top:hover {
    transform: none;
  }
}

@media all and (max-width: 720px) {
  .pub-back-to-top {
    right: 1rem;
    bottom: 1.15rem;
    width: 36px;
    height: 36px;
  }
}
`

export default (() => BackToTop) satisfies QuartzComponentConstructor
