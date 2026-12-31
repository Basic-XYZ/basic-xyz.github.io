function initImageLightbox() {
  const overlay = document.getElementById("pub-image-lightbox") as HTMLDivElement | null
  if (!overlay) return

  const stage = overlay.querySelector<HTMLDivElement>(".lb-stage")
  const frame = overlay.querySelector<HTMLDivElement>(".lb-frame")
  const imgEl = overlay.querySelector<HTMLImageElement>(".lb-img")
  const captionEl = overlay.querySelector<HTMLDivElement>(".lb-caption")
  const captionTextEl = overlay.querySelector<HTMLSpanElement>(".lb-caption-text")
  const counterEl = overlay.querySelector<HTMLSpanElement>(".lb-counter")
  const zoomBtn = overlay.querySelector<HTMLButtonElement>(".lb-zoom-btn")
  const closeBtn = overlay.querySelector<HTMLButtonElement>(".lb-close-btn")
  const prevBtn = overlay.querySelector<HTMLButtonElement>(".lb-prev-btn")
  const nextBtn = overlay.querySelector<HTMLButtonElement>(".lb-next-btn")

  if (!stage || !frame || !imgEl || !captionEl || !counterEl || !zoomBtn || !closeBtn || !prevBtn || !nextBtn) {
    return
  }

  // Collect zoomable images inside article content only (exclude links, homepage showcase, UI chrome)
  const candidates = Array.from(
    document.querySelectorAll<HTMLImageElement>("#quartz-body > .center article img"),
  )

  const zoomableImages = candidates.filter((img) => {
    if (img.hasAttribute("data-no-lightbox")) return false
    if (img.closest("a")) return false
    if (img.closest(".dk-hero-stage, .dk-strip-section, .dk-stream-layout, .pub-nav-bar")) {
      return false
    }
    const rect = img.getBoundingClientRect()
    if (img.complete && img.naturalWidth > 0 && img.naturalWidth < 64) return false
    if (rect.width > 0 && rect.width < 64) return false
    return true
  })

  if (zoomableImages.length === 0) return

  let activeIndex = -1
  let isZoomed = false
  let lastTrigger: HTMLElement | null = null
  let isDragging = false
  let dragMoved = false
  let dragStartX = 0
  let dragStartY = 0
  let scrollStartX = 0
  let scrollStartY = 0

  const getCaptionText = (img: HTMLImageElement): string => {
    const figure = img.closest("figure")
    const figcaption = figure?.querySelector("figcaption")
    if (figcaption) {
      const text = figcaption.textContent?.replace(/\s+/g, " ").trim() ?? ""
      if (text) return text
    }
    const alt = img.getAttribute("alt")?.trim() ?? ""
    // Avoid dumping verbose AI-generation accessibility prompts under the lightbox
    return alt.length > 0 && alt.length <= 72 ? alt : ""
  }

  const updateZoomState = (zoomed: boolean) => {
    isZoomed = zoomed
    overlay.classList.toggle("is-zoomed", zoomed)
    zoomBtn.setAttribute("aria-pressed", String(zoomed))
    zoomBtn.setAttribute("title", zoomed ? "适应屏幕" : "放大细节")
    zoomBtn.setAttribute("aria-label", zoomed ? "适应屏幕" : "放大细节")
    const zoomLabel = zoomBtn.querySelector<HTMLSpanElement>(".lb-zoom-label")
    if (zoomLabel) {
      zoomLabel.textContent = zoomed ? "适应" : "放大"
    }

    if (zoomed) {
      // Center the zoomed image inside the scrollable stage
      window.requestAnimationFrame(() => {
        stage.scrollLeft = Math.max(0, (stage.scrollWidth - stage.clientWidth) / 2)
        stage.scrollTop = Math.max(0, (stage.scrollHeight - stage.clientHeight) / 2)
      })
    } else {
      stage.scrollLeft = 0
      stage.scrollTop = 0
    }
  }

  const renderSlide = (index: number) => {
    const safeIndex = (index + zoomableImages.length) % zoomableImages.length
    activeIndex = safeIndex
    const source = zoomableImages[safeIndex]

    updateZoomState(false)

    const isDiagram = Boolean(source.closest(".is-diagram-canvas"))
    frame.classList.toggle("is-diagram", isDiagram)

    imgEl.src = source.currentSrc || source.src
    imgEl.alt = source.alt || ""

    const caption = getCaptionText(source)
    if (captionTextEl) captionTextEl.textContent = caption
    captionEl.hidden = !caption

    const multiple = zoomableImages.length > 1
    counterEl.textContent = multiple ? `${safeIndex + 1} / ${zoomableImages.length}` : ""
    counterEl.hidden = !multiple
    prevBtn.hidden = !multiple
    nextBtn.hidden = !multiple
  }

  const openLightbox = (index: number, trigger: HTMLElement) => {
    lastTrigger = trigger
    renderSlide(index)
    overlay.classList.add("is-open")
    overlay.setAttribute("aria-hidden", "false")
    document.documentElement.classList.add("pub-lightbox-open")
    closeBtn.focus({ preventScroll: true })
  }

  const closeLightbox = () => {
    if (!overlay.classList.contains("is-open")) return
    overlay.classList.remove("is-open")
    overlay.setAttribute("aria-hidden", "true")
    document.documentElement.classList.remove("pub-lightbox-open")
    updateZoomState(false)
    activeIndex = -1
    if (lastTrigger && document.contains(lastTrigger)) {
      lastTrigger.focus({ preventScroll: true })
    }
    lastTrigger = null
  }

  const cleanups: Array<() => void> = []

  zoomableImages.forEach((img, index) => {
    img.classList.add("pub-zoomable-img")
    if (!img.hasAttribute("tabindex")) {
      img.setAttribute("tabindex", "0")
    }
    img.setAttribute("role", "button")
    if (!img.hasAttribute("title")) {
      img.setAttribute("title", "点击放大查看")
    }

    const onClick = (e: MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      openLightbox(index, img)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        openLightbox(index, img)
      }
    }

    img.addEventListener("click", onClick)
    img.addEventListener("keydown", onKeyDown)
    cleanups.push(() => {
      img.removeEventListener("click", onClick)
      img.removeEventListener("keydown", onKeyDown)
    })
  })

  const onOverlayClick = (e: MouseEvent) => {
    if (dragMoved) {
      dragMoved = false
      return
    }
    const target = e.target as HTMLElement | null
    if (!target) return
    if (target === overlay || target === stage) {
      closeLightbox()
    }
  }

  const onImgClick = (e: MouseEvent) => {
    e.stopPropagation()
    if (dragMoved) {
      dragMoved = false
      return
    }
    updateZoomState(!isZoomed)
  }

  const onZoomBtnClick = (e: MouseEvent) => {
    e.stopPropagation()
    updateZoomState(!isZoomed)
  }

  const onCloseClick = (e: MouseEvent) => {
    e.stopPropagation()
    closeLightbox()
  }

  const onPrevClick = (e: MouseEvent) => {
    e.stopPropagation()
    if (activeIndex >= 0) renderSlide(activeIndex - 1)
  }

  const onNextClick = (e: MouseEvent) => {
    e.stopPropagation()
    if (activeIndex >= 0) renderSlide(activeIndex + 1)
  }

  const onKeyDownGlobal = (e: KeyboardEvent) => {
    if (!overlay.classList.contains("is-open")) return
    if (e.key === "Escape") {
      e.preventDefault()
      closeLightbox()
    } else if (e.key === "ArrowLeft" && zoomableImages.length > 1) {
      e.preventDefault()
      renderSlide(activeIndex - 1)
    } else if (e.key === "ArrowRight" && zoomableImages.length > 1) {
      e.preventDefault()
      renderSlide(activeIndex + 1)
    }
  }

  // Drag-to-pan when zoomed on desktop
  const onPointerDown = (e: MouseEvent) => {
    if (!isZoomed || e.button !== 0) return
    isDragging = true
    dragMoved = false
    dragStartX = e.clientX
    dragStartY = e.clientY
    scrollStartX = stage.scrollLeft
    scrollStartY = stage.scrollTop
    stage.classList.add("is-dragging")
  }

  const onPointerMove = (e: MouseEvent) => {
    if (!isDragging) return
    const dx = e.clientX - dragStartX
    const dy = e.clientY - dragStartY
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragMoved = true
    }
    stage.scrollLeft = scrollStartX - dx
    stage.scrollTop = scrollStartY - dy
  }

  const onPointerUp = () => {
    if (!isDragging) return
    isDragging = false
    stage.classList.remove("is-dragging")
  }

  overlay.addEventListener("click", onOverlayClick)
  imgEl.addEventListener("click", onImgClick)
  zoomBtn.addEventListener("click", onZoomBtnClick)
  closeBtn.addEventListener("click", onCloseClick)
  prevBtn.addEventListener("click", onPrevClick)
  nextBtn.addEventListener("click", onNextClick)
  window.addEventListener("keydown", onKeyDownGlobal)
  stage.addEventListener("mousedown", onPointerDown)
  window.addEventListener("mousemove", onPointerMove)
  window.addEventListener("mouseup", onPointerUp)

  window.addCleanup(() => {
    closeLightbox()
    cleanups.forEach((fn) => fn())
    overlay.removeEventListener("click", onOverlayClick)
    imgEl.removeEventListener("click", onImgClick)
    zoomBtn.removeEventListener("click", onZoomBtnClick)
    closeBtn.removeEventListener("click", onCloseClick)
    prevBtn.removeEventListener("click", onPrevClick)
    nextBtn.removeEventListener("click", onNextClick)
    window.removeEventListener("keydown", onKeyDownGlobal)
    stage.removeEventListener("mousedown", onPointerDown)
    window.removeEventListener("mousemove", onPointerMove)
    window.removeEventListener("mouseup", onPointerUp)
  })
}

document.addEventListener("nav", initImageLightbox)
