
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis = null;
    let animationFrame = null;

    function stop() {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }

      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    }

    function start() {
      stop();

      if (motionQuery.matches || document.hidden) {
        return;
      }

      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,

        prevent: (node) =>
          Boolean(node.closest(".project-modal"))
      });

      function raf(time) {
        if (!lenis) return;

        lenis.raf(time);
        animationFrame = requestAnimationFrame(raf);
      }

      animationFrame = requestAnimationFrame(raf);
    }

    start();

    motionQuery.addEventListener("change", start);

    document.addEventListener(
      "visibilitychange",
      start
    );

    return () => {
      stop();

      motionQuery.removeEventListener("change", start);

      document.removeEventListener(
        "visibilitychange",
        start
      );
    };
  }, []);

  return null;
}
