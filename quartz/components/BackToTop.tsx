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
  right: 1.75rem;
  bottom: 2.25rem;
  z-index: 90;
  width: 44px;
  height: 44px;
  padding: 0;
  margin: 0;
  border: 1px solid var(--ed-border-strong, rgba(255, 255, 255, 0.18));
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--ed-paper, #000000) 86%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
  color: var(--ed-ink, #ffffff);
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transform: translateY(10px) scale(0.94);
  transition:
    opacity 0.22s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.16s ease,
    border-color 0.18s ease,
    box-shadow 0.2s ease;
}

/* Keep the button inside the reader's sightline on wide monitors:
   1. On wide essay pages (>=1240px), content is dead-center (680px wide, right edge at 50%+340px)
      and TOC starts 44px beside it (50%+384px) -> anchor BackToTop right under the TOC left edge.
   2. On medium laptop essay pages (1020px-1239px), anchor below the 2-column right TOC.
   3. On full-width index pages, anchor right beside the 1120px page container. */
@media all and (min-width: 1240px) {
  body:has(#quartz-body > .sidebar.right:not(:empty)) .pub-back-to-top {
    left: min(calc(50% + 384px), calc(100vw - 60px));
    right: auto;
  }
}

@media all and (min-width: 1020px) and (max-width: 1239px) {
  body:has(#quartz-body > .sidebar.right:not(:empty)) .pub-back-to-top {
    left: min(calc(50% + 260px), calc(100vw - 60px));
    right: auto;
  }
}

@media all and (min-width: 1260px) {
  body:not(:has(#quartz-body > .sidebar.right:not(:empty))) .pub-back-to-top {
    left: calc(50% + 548px);
    right: auto;
  }
}

:root[saved-theme="light"] .pub-back-to-top {
  box-shadow: 0 6px 20px rgba(13, 14, 16, 0.1);
}

.pub-back-to-top.is-visible {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0) scale(1);
}

.pub-back-to-top:hover {
  color: var(--ed-accent, #7fa090);
  border-color: var(--ed-accent-border, rgba(127, 160, 144, 0.42));
  transform: translateY(-2px) scale(1.03);
}

.pub-back-to-top:active {
  transform: translateY(0) scale(0.97);
}

.pub-back-to-top:focus-visible {
  outline: 2px solid var(--ed-accent, #7fa090);
  outline-offset: 3px;
}

.pub-back-to-top .btt-ring-svg {
  position: absolute;
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  transform: rotate(-90deg);
  pointer-events: none;
}

.pub-back-to-top .btt-track-ring {
  stroke: var(--ed-border, rgba(255, 255, 255, 0.12));
}

.pub-back-to-top .btt-progress-ring {
  stroke: var(--ed-accent, #7fa090);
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
