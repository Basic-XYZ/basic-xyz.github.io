// @ts-ignore
import script from "./scripts/lightbox.inline"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const ImageLightbox: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div
      id="pub-image-lightbox"
      class={classNames(displayClass, "pub-image-lightbox")}
      role="dialog"
      aria-modal="true"
      aria-label="图片放大预览"
      aria-hidden="true"
    >
      <div class="lb-topbar">
        <span class="lb-counter" hidden></span>
        <div class="lb-actions">
          <button
            type="button"
            class="lb-btn lb-zoom-btn"
            aria-label="放大细节"
            aria-pressed="false"
            title="放大细节"
          >
            <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="5.25" stroke="currentColor" stroke-width="1.5" />
              <path
                d="M12.2 12.2L15.75 15.75M8 5.75V10.25M5.75 8H10.25"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
            <span class="lb-zoom-label">放大</span>
          </button>
          <button
            type="button"
            class="lb-btn lb-close-btn"
            aria-label="关闭预览"
            title="关闭 (Esc)"
          >
            <svg viewBox="0 0 18 18" width="16" height="16" fill="none" aria-hidden="true">
              <path
                d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <button
        type="button"
        class="lb-nav-btn lb-prev-btn"
        aria-label="上一张图片"
        title="上一张 (←)"
        hidden
      >
        <svg viewBox="0 0 18 18" width="18" height="18" fill="none" aria-hidden="true">
          <path
            d="M11 4L6 9L11 14"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <div class="lb-stage">
        <div class="lb-frame">
          <img class="lb-img" src="" alt="" draggable={false} />
        </div>
      </div>

      <button
        type="button"
        class="lb-nav-btn lb-next-btn"
        aria-label="下一张图片"
        title="下一张 (→)"
        hidden
      >
        <svg viewBox="0 0 18 18" width="18" height="18" fill="none" aria-hidden="true">
          <path
            d="M7 4L12 9L7 14"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <div class="lb-caption" hidden>
        <span class="lb-caption-text"></span>
      </div>
    </div>
  )
}

ImageLightbox.afterDOMLoaded = script
ImageLightbox.css = `
html.pub-lightbox-open {
  overflow: hidden !important;
}

img.pub-zoomable-img {
  cursor: zoom-in;
  transition: opacity 0.18s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

img.pub-zoomable-img:hover {
  opacity: 0.94;
}

img.pub-zoomable-img:focus-visible {
  outline: 2px solid var(--ed-accent, #7fa090);
  outline-offset: 4px;
}

.pub-image-lightbox {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(6, 7, 8, 0.92);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.2s ease, visibility 0.2s ease;
}

.pub-image-lightbox.is-open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.pub-image-lightbox .lb-topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1220;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.35rem;
  pointer-events: none;
}

.pub-image-lightbox .lb-counter {
  font-family: var(--codeFont, monospace);
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.68);
  background: rgba(20, 22, 25, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  padding: 0.3rem 0.75rem;
  pointer-events: auto;
}

.pub-image-lightbox .lb-actions {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  pointer-events: auto;
}

.pub-image-lightbox .lb-btn {
  appearance: none;
  height: 36px;
  min-width: 36px;
  padding: 0 0.75rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(20, 22, 25, 0.78);
  color: rgba(255, 255, 255, 0.9);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  font-family: var(--bodyFont, sans-serif);
  font-size: 0.78rem;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
}

.pub-image-lightbox .lb-close-btn {
  padding: 0;
  width: 36px;
}

.pub-image-lightbox .lb-btn:hover {
  background: rgba(42, 46, 52, 0.92);
  border-color: rgba(255, 255, 255, 0.34);
  color: #ffffff;
}

.pub-image-lightbox .lb-btn:focus-visible,
.pub-image-lightbox .lb-nav-btn:focus-visible {
  outline: 2px solid var(--ed-accent, #7fa090);
  outline-offset: 2px;
}

.pub-image-lightbox .lb-stage {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.2rem 4.2rem 4.8rem;
  box-sizing: border-box;
  overflow: hidden;
}

.pub-image-lightbox.is-zoomed .lb-stage {
  display: block;
  overflow: auto;
  padding: 4.4rem 2.2rem 4.8rem;
  cursor: grab;
  -webkit-overflow-scrolling: touch;
}

.pub-image-lightbox.is-zoomed .lb-stage.is-dragging {
  cursor: grabbing;
}

.pub-image-lightbox .lb-frame {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  max-height: 100%;
  border-radius: 4px;
  transform: scale(0.97);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.pub-image-lightbox.is-open .lb-frame {
  transform: scale(1);
}

.pub-image-lightbox.is-zoomed .lb-frame {
  display: block;
  width: max-content;
  max-width: none;
  max-height: none;
  margin: 0 auto;
}

.pub-image-lightbox .lb-frame.is-diagram {
  background: #f5f6f7;
  padding: 0.75rem;
  border-radius: 8px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
}

.pub-image-lightbox .lb-img {
  display: block;
  max-width: min(92vw, 1440px);
  max-height: calc(100vh - 9.5rem);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 3px;
  box-shadow: 0 24px 68px rgba(0, 0, 0, 0.62);
  cursor: zoom-in;
  user-select: none;
  -webkit-user-drag: none;
}

.pub-image-lightbox .lb-frame.is-diagram .lb-img {
  box-shadow: none;
}

.pub-image-lightbox.is-zoomed .lb-img {
  max-width: none;
  max-height: none;
  width: min(max(145vw, 1360px), 2400px);
  height: auto;
  cursor: zoom-out;
}

.pub-image-lightbox .lb-nav-btn {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1220;
  width: 42px;
  height: 42px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(20, 22, 25, 0.76);
  color: rgba(255, 255, 255, 0.88);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease;
}

.pub-image-lightbox .lb-nav-btn[hidden],
.pub-image-lightbox .lb-caption[hidden],
.pub-image-lightbox .lb-counter[hidden] {
  display: none !important;
}

.pub-image-lightbox .lb-prev-btn {
  left: 1.25rem;
}

.pub-image-lightbox .lb-next-btn {
  right: 1.25rem;
}

.pub-image-lightbox .lb-nav-btn:hover {
  background: rgba(42, 46, 52, 0.94);
  border-color: rgba(255, 255, 255, 0.36);
  color: #ffffff;
}

.pub-image-lightbox .lb-caption {
  position: fixed;
  left: 50%;
  bottom: 1.15rem;
  transform: translateX(-50%);
  z-index: 1220;
  max-width: min(88vw, 760px);
  padding: 0.48rem 0.95rem;
  border-radius: 8px;
  background: rgba(14, 16, 18, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.82rem;
  line-height: 1.55;
  text-align: center;
  pointer-events: none;
}

.pub-image-lightbox .lb-caption-text {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media all and (max-width: 720px) {
  .pub-image-lightbox .lb-topbar {
    padding: 0.75rem 0.9rem;
  }

  .pub-image-lightbox .lb-stage {
    padding: 3.6rem 0.75rem 4.2rem;
  }

  .pub-image-lightbox.is-zoomed .lb-stage {
    padding: 3.8rem 0.75rem 4.2rem;
  }

  .pub-image-lightbox .lb-img {
    max-width: 94vw;
    max-height: calc(100vh - 8.5rem);
  }

  .pub-image-lightbox.is-zoomed .lb-img {
    width: 190vw;
  }

  .pub-image-lightbox .lb-nav-btn {
    width: 36px;
    height: 36px;
    top: auto;
    bottom: 1.05rem;
    transform: none;
  }

  .pub-image-lightbox .lb-prev-btn {
    left: 0.9rem;
  }

  .pub-image-lightbox .lb-next-btn {
    right: 0.9rem;
  }

  .pub-image-lightbox .lb-caption {
    bottom: 4.1rem;
    width: calc(100vw - 2rem);
    max-width: calc(100vw - 2rem);
    font-size: 0.78rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pub-image-lightbox,
  .pub-image-lightbox .lb-frame,
  img.pub-zoomable-img {
    transition: none;
  }
}
`

export default (() => ImageLightbox) satisfies QuartzComponentConstructor
