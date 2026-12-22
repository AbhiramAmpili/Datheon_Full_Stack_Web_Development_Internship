
import { useEffect, useRef, useState } from "react";

export default function useScenePerformance() {
  const containerRef = useRef(null);

  const [visible, setVisible] = useState(false);

  const [tabVisible, setTabVisible] = useState(
    !document.hidden
  );

  const [mobile, setMobile] = useState(
    window.matchMedia("(max-width: 768px)").matches
  );

  const [reducedMotion, setReducedMotion] = useState(
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  );

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        rootMargin: "100px",
        threshold: 0
      }
    );

    observer.observe(element);

    const mobileQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleResize = () => {
      setMobile(mobileQuery.matches);
    };

    const handleMotion = () => {
      setReducedMotion(motionQuery.matches);
    };

    const handleVisibility = () => {
      setTabVisible(!document.hidden);
    };

    mobileQuery.addEventListener("change", handleResize);
    motionQuery.addEventListener("change", handleMotion);

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      observer.disconnect();

      mobileQuery.removeEventListener(
        "change",
        handleResize
      );

      motionQuery.removeEventListener(
        "change",
        handleMotion
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  return {
    containerRef,
    mobile,
    reducedMotion,
    frameloop:
      visible && tabVisible && !reducedMotion
        ? "always"
        : "demand",
    dpr: mobile ? 1 : [1, 1.5]
  };
}
