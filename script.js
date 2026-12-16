const portfolio = document.getElementById("portfolio");
const trace = document.getElementById("trace");
const traceRoutes = new Set(["#trace", "#memory-guide", "#trace-wireframe"]);
const homeTitle = document.title;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let revealObserver;

function showReveal(element, animate) {
  element.classList.remove("reveal-pending");
  revealObserver?.unobserve(element);
  if (animate) {
    element.classList.add("reveal-enter");
  }
}

function observeReveals(view) {
  revealObserver?.disconnect();
  revealObserver = undefined;
  document.querySelectorAll(".reveal-pending, .reveal-enter").forEach((element) => {
    element.classList.remove("reveal-pending", "reveal-enter");
  });
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

  revealObserver = new IntersectionObserver((entries, observer) => {
    if (observer !== revealObserver) return;
    for (const entry of entries) {
      if (entry.isIntersecting) showReveal(entry.target, true);
    }
  });

  for (const element of view.querySelectorAll("[data-scroll-reveal]")) {
    // 이미 읽은 영역과 현재 보이는 영역은 바로 표시합니다.
    if (element.getBoundingClientRect().top < document.documentElement.clientHeight) continue;
    element.classList.add("reveal-pending");
    revealObserver.observe(element);
  }
}

function showCurrentView(isNavigation) {
  const hash = window.location.hash;
  const showTrace = traceRoutes.has(hash);
  const viewChanged = portfolio.hidden !== showTrace;
  portfolio.hidden = showTrace;
  trace.hidden = !showTrace;
  document.title = showTrace ? "TRACE · 주연정 BX Design Portfolio" : homeTitle;

  const target = document.getElementById(hash.slice(1));
  if (target && (viewChanged || !isNavigation)) {
    target.scrollIntoView({ behavior: "instant" });
  } else if (viewChanged) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  if (isNavigation && viewChanged) {
    const focusTarget = showTrace ? target : document.getElementById("work");
    if (focusTarget) {
      focusTarget.setAttribute("tabindex", "-1");
      focusTarget.focus({ preventScroll: true });
    }
  }
  if (viewChanged || !isNavigation) observeReveals(showTrace ? trace : portfolio);
}

showCurrentView(false);
window.addEventListener("hashchange", () => showCurrentView(true));
reducedMotion.addEventListener("change", () => observeReveals(trace.hidden ? portfolio : trace));
document.addEventListener("focusin", (event) => {
  const element = event.target.closest("[data-scroll-reveal]");
  if (element) {
    showReveal(element, false);
    element.classList.remove("reveal-enter");
  }
});
document.addEventListener("animationend", (event) => {
  if (event.animationName === "reveal-on-scroll") {
    event.target.classList.remove("reveal-enter");
  }
});
