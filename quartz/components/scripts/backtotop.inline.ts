const RING_CIRCUMFERENCE = 2 * Math.PI * 18

function initBackToTop() {
  const btn = document.getElementById("pub-back-to-top") as HTMLButtonElement | null
  if (!btn) return

  const progressCircle = btn.querySelector<SVGCircleElement>(".btt-progress-ring")
  const THRESHOLD = 220
  let rafId = 0
  let scrollAnimId = 0

  const getScrollTop = () =>
    window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0

  const setScrollTopInstant = (y: number) => {
    window.scrollTo({ top: y, left: 0, behavior: "instant" as ScrollBehavior })
    document.documentElement.scrollTop = y
    document.body.scrollTop = y
  }

  const cancelScrollAnim = () => {
    if (scrollAnimId) {
      window.cancelAnimationFrame(scrollAnimId)
      scrollAnimId = 0
    }
  }

  const update = () => {
    rafId = 0
    const scrollTop = getScrollTop()
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    )
    const visible = scrollTop > THRESHOLD
    btn.classList.toggle("is-visible", visible)
    btn.setAttribute("aria-hidden", String(!visible))
    btn.tabIndex = visible ? 0 : -1

    if (progressCircle) {
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll))
      progressCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio))
    }
  }

  const onScroll = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(update)
    }
  }

  const scrollToTop = (e: Event) => {
    e.preventDefault()
    cancelScrollAnim()

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const startY = getScrollTop()
    if (reduced || startY <= 1) {
      setScrollTopInstant(0)
      update()
      return
    }

    const duration = 380
    const startTime = performance.now()
    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextY = progress >= 1 ? 0 : Math.round(startY * (1 - eased))
      setScrollTopInstant(nextY)
      if (progress < 1) {
        scrollAnimId = window.requestAnimationFrame(step)
      } else {
        scrollAnimId = 0
        // Double-tap top after frame settles in case lazy images shifted layout height
        window.requestAnimationFrame(() => {
          if (getScrollTop() !== 0) setScrollTopInstant(0)
          update()
        })
      }
    }
    scrollAnimId = window.requestAnimationFrame(step)
  }

  btn.addEventListener("click", scrollToTop)
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onScroll, { passive: true })
  window.addEventListener("wheel", cancelScrollAnim, { passive: true })
  window.addEventListener("touchstart", cancelScrollAnim, { passive: true })
  update()

  window.addCleanup(() => {
    cancelScrollAnim()
    btn.removeEventListener("click", scrollToTop)
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", onScroll)
    window.removeEventListener("wheel", cancelScrollAnim)
    window.removeEventListener("touchstart", cancelScrollAnim)
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
  })
}

document.addEventListener("nav", initBackToTop)
