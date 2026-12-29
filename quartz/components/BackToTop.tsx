// @ts-ignore
import script from "./scripts/backtotop.inline"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const RING_CIRCUMFERENCE = (2 * Math.PI * 18).toFixed(2)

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
        class="btt-ring-svg"
        viewBox="0 0 42 42"
        width="42"
        height="42"
        fill="none"
        aria-hidden="true"
      >
        <circle class="btt-track-ring" cx="21" cy="21" r="18" stroke-width="1.25" />
        <circle
          class="btt-progress-ring"
          cx="21"
          cy="21"
          r="18"
          stroke-width="1.5"
          stroke-dasharray={RING_CIRCUMFERENCE}
          stroke-dashoffset={RING_CIRCUMFERENCE}
        />
      </svg>
      <svg
        class="btt-arrow-svg"
        viewBox="0 0 16 16"
        width="15"
        height="15"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 9.75L8 5.25L12.5 9.75"
          stroke="currentColor"
          stroke-width="1.55"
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
  position: fixed !important;
  right: 2rem;
  bottom: 2rem;
  z-index: 90;
  width: 42px;
  height: 42px;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--ed-surface, #ffffff) 92%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 16px rgba(20, 21, 24, 0.08);
  color: var(--ed-ink, #141518);
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transform: translateY(10px) scale(0.94);
  transition:
    opacity 0.22s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.16s ease,
    box-shadow 0.2s ease;
}

:root[saved-theme="dark"] .pub-back-to-top {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.42);
}

.pub-back-to-top.is-visible {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}

.pub-back-to-top:hover {
  color: var(--ed-red, #c43e29);
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 8px 22px rgba(20, 21, 24, 0.12);
}

.pub-back-to-top:active {
  transform: translateY(0) scale(0.97);
}

.pub-back-to-top:focus-visible {
  outline: 2px solid var(--ed-red, #c43e29);
  outline-offset: 3px;
}

.pub-back-to-top .btt-ring-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  pointer-events: none;
}

.pub-back-to-top .btt-track-ring {
  stroke: var(--ed-border, rgba(20, 21, 24, 0.14));
}

.pub-back-to-top .btt-progress-ring {
  stroke: var(--ed-red, #c43e29);
  stroke-linecap: round;
  transition: stroke-dashoffset 0.1s linear;
}

.pub-back-to-top .btt-arrow-svg {
  position: relative;
  z-index: 1;
  transition: transform 0.18s ease;
}

.pub-back-to-top:hover .btt-arrow-svg {
  transform: translateY(-1.5px);
}

@media (prefers-reduced-motion: reduce) {
  .pub-back-to-top,
  .pub-back-to-top .btt-arrow-svg,
  .pub-back-to-top .btt-progress-ring {
    transition: opacity 0.12s ease, color 0.12s ease;
  }
  .pub-back-to-top:hover,
  .pub-back-to-top:hover .btt-arrow-svg {
    transform: none;
  }
}

@media all and (max-width: 720px) {
  .pub-back-to-top {
    right: 1.1rem;
    bottom: 1.25rem;
    width: 40px;
    height: 40px;
  }
}
`

export default (() => BackToTop) satisfies QuartzComponentConstructor
