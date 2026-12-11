/* Small one-time card entrances, never scrubbed to the scroll position. */
(() => {
  if (!window.gsap || !window.ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.batch(".age-card", {
    start: "top 94%",
    once: true,
    onEnter: cards => gsap.fromTo(cards,
      { y: 22, rotation: 2, opacity: 0.8 },
      { y: 0, rotation: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "transform,opacity" })
  });
})();
