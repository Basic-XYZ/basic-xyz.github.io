document.addEventListener("nav", () => {
  const btn = document.getElementById("pub-back-to-top") as HTMLButtonElement | null
  if (!btn) return

  const THRESHOLD = 360

  const updateVisibility = () => {
    const visible = window.scrollY > THRESHOLD
    btn.classList.toggle("is-visible", visible)
    btn.setAttribute("aria-hidden", String(!visible))
    btn.tabIndex = visible ? 0 : -1
  }

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
  }

  btn.addEventListener("click", scrollToTop)
  window.addEventListener("scroll", updateVisibility, { passive: true })
  updateVisibility()

  window.addCleanup(() => {
    btn.removeEventListener("click", scrollToTop)
    window.removeEventListener("scroll", updateVisibility)
  })
})
