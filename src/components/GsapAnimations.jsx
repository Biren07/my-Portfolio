"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { SplitText } from "gsap/SplitText";

// Note: section titles are animated word-by-word via SplitText below, and
// project cards are animated locally in ProjectsSection (Flip + its own
// reveal), so both are intentionally excluded from the generic reveal pass.
const REVEAL_SELECTOR = [
  ".portfolio-section-intro",
  ".portfolio-tag",
  ".blog-card",
  ".workflow-card",
  ".workflow-banner",
  ".availability-card",
  ".availability-footer",
  ".about-track",
  ".about-metric",
  ".about-practice li",
  ".portfolio-note",
  ".portfolio-credentials a",
  ".portfolio-timeline li",
  ".portfolio-experience-link",
  ".portfolio-contact-methods li",
  ".portfolio-form",
].join(",");

/**
 * Site-wide GSAP motion: hero intro timeline, magnetic hero buttons, and
 * once-only scroll reveals for cards/sections. New nodes added later by the
 * API (projects, filters) are picked up via MutationObserver. Skipped when
 * the user prefers reduced motion.
 */
export function GsapAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);
    let observer = null;
    let scheduled = false;

    // Smooth anchor navigation via ScrollTo (sticky-header offset built in).
    // Only same-page hash links are intercepted; routes keep Next behaviour.
    const onDocumentClick = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || link.classList.contains("portfolio-skip")) return;
      if (link.classList.contains("footer-back-to-top")) {
        event.preventDefault();
        gsap.to(window, { scrollTo: { y: 0 }, duration: 1, ease: "power3.inOut" });
        window.history.pushState(null, "", window.location.pathname);
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      let url;
      try { url = new URL(link.href, window.location.href); } catch { return; }
      const header = document.querySelector(".portfolio-header");
      const offsetY = header ? header.offsetHeight : 0;

      if (url.pathname === window.location.pathname && url.hash.length > 1) {
        let target = null;
        try { target = document.querySelector(url.hash); } catch { target = null; }
        if (!target) return;
        event.preventDefault();
        gsap.to(window, {
          scrollTo: { y: target, offsetY },
          duration: 1,
          ease: "power3.inOut",
        });
        window.history.pushState(null, "", url.hash);
        return;
      }

      // Logo / Home link on the homepage: eased scroll back to top
      if (url.pathname === "/" && window.location.pathname === "/" && !url.hash && link.getAttribute("href") === "/") {
        event.preventDefault();
        gsap.to(window, { scrollTo: { y: 0 }, duration: 1, ease: "power3.inOut" });
        window.history.pushState(null, "", "/");
      }
    };
    document.addEventListener("click", onDocumentClick);

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.from(".hero-meta, .hero-role, .hero-description, .hero-actions, .hero-stack", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.1,
        clearProps: "transform",
      });

      // Hero name: SplitText char-by-char rise
      const heroName = document.querySelector(".hero-name");
      if (heroName) {
        const nameSplit = SplitText.create(heroName, { type: "chars" });
        gsap.from(nameSplit.chars, {
          y: 44,
          opacity: 0,
          rotateX: -70,
          transformOrigin: "50% 100%",
          duration: 0.7,
          stagger: 0.035,
          ease: "back.out(1.5)",
          delay: 0.25,
          clearProps: "transform",
        });
      }
      gsap.from(".hero-portrait", {
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
        clearProps: "transform",
      });

      // Portrait: gentle idle float + mouse-driven 3D tilt, paused off-screen
      const portrait = document.querySelector(".hero-portrait");
      if (portrait) {
        gsap.set(portrait, { transformPerspective: 900 });
        const floatTween = gsap.to(portrait, {
          y: -16,
          duration: 2.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
        ScrollTrigger.create({
          trigger: ".portfolio-hero",
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => { if (self.isActive) floatTween.play(); else floatTween.pause(); },
        });

        if (window.matchMedia("(pointer: fine)").matches) {
          const hero = document.querySelector(".portfolio-hero");
          const rotateYTo = gsap.quickTo(portrait, "rotationY", { duration: 0.5, ease: "power3" });
          const rotateXTo = gsap.quickTo(portrait, "rotationX", { duration: 0.5, ease: "power3" });
          hero?.addEventListener("mousemove", (event) => {
            const rect = portrait.getBoundingClientRect();
            const nx = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
            const ny = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
            rotateYTo(nx * 11);
            rotateXTo(-ny * 8);
          });
          hero?.addEventListener("mouseleave", () => { rotateYTo(0); rotateXTo(0); });
        }
      }

      // Core-stack tiles: wave float loop + playful hover bounce
      const stackTiles = gsap.utils.toArray(".hero-stack-list li");
      if (stackTiles.length) {
        gsap.to(stackTiles, {
          y: -9,
          duration: 1.15,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          stagger: 0.12,
        });
        stackTiles.forEach((tile) => {
          tile.addEventListener("mouseenter", () => {
            gsap.to(tile, { scale: 1.22, rotation: -6, duration: 0.3, ease: "back.out(2)" });
          });
          tile.addEventListener("mouseleave", () => {
            gsap.to(tile, { scale: 1, rotation: 0, duration: 0.4, ease: "power3.out" });
          });
        });
      }

      // Scroll reveals (marked nodes are never re-animated)
      const initReveals = () => {
        scheduled = false;
        const elements = gsap.utils.toArray(REVEAL_SELECTOR).filter((el) => !el.dataset.gsapReveal);
        if (!elements.length) return;
        elements.forEach((el) => { el.dataset.gsapReveal = "1"; });
        gsap.set(elements, { opacity: 0, y: 28 });
        ScrollTrigger.batch(elements, {
          start: "top 90%",
          once: true,
          onEnter: (batch) => gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            overwrite: true,
            clearProps: "transform",
          }),
        });
        ScrollTrigger.refresh();
      };

      // Blog cover photos: scrub parallax while the card passes the viewport
      const initPhotoParallax = () => {
        document.querySelectorAll(".blog-cover img").forEach((img) => {
          if (img.dataset.gsapParallax) return;
          img.dataset.gsapParallax = "1";
          gsap.set(img, { scale: 1.22 });
          gsap.fromTo(img, { yPercent: -8 }, {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".blog-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });
      };

      // Section titles: SplitText word-by-word reveal on scroll
      const initTitleSplits = () => {
        document.querySelectorAll(".portfolio-section-title").forEach((title) => {
          if (title.dataset.gsapSplit) return;
          title.dataset.gsapSplit = "1";
          const split = SplitText.create(title, { type: "words" });
          gsap.set(split.words, { opacity: 0, y: 24 });
          ScrollTrigger.create({
            trigger: title,
            start: "top 88%",
            once: true,
            onEnter: () => gsap.to(split.words, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform",
            }),
          });
        });
      };

      initReveals();
      initPhotoParallax();
      initTitleSplits();
      observer = new MutationObserver(() => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { initReveals(); initPhotoParallax(); initTitleSplits(); });
      });
      observer.observe(document.body, { childList: true, subtree: true });

      // Gentle magnetic pull on the hero call-to-action buttons (fine pointers only)
      if (window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll(".hero-actions .portfolio-button").forEach((button) => {
          const xTo = gsap.quickTo(button, "x", { duration: 0.3, ease: "power3" });
          const yTo = gsap.quickTo(button, "y", { duration: 0.3, ease: "power3" });
          button.addEventListener("mousemove", (event) => {
            const rect = button.getBoundingClientRect();
            xTo((event.clientX - rect.left - rect.width / 2) * 0.18);
            yTo((event.clientY - rect.top - rect.height / 2) * 0.28);
          });
          button.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
        });
      }
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
      document.removeEventListener("click", onDocumentClick);
      if (observer) observer.disconnect();
      ctx.revert();
    };
  }, []);

  return null;
}
