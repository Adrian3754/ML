"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

type ScrollRevealSectionProps = ComponentPropsWithoutRef<"section">;

export default function ScrollRevealSection({
  className = "",
  ...props
}: ScrollRevealSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const sectionHeight = Math.max(section.getBoundingClientRect().height, 1);
    const enterThreshold = Math.min(
      0.3,
      (window.innerHeight * 0.5) / sectionHeight,
    );
    const exitThreshold = enterThreshold * 0.7;
    const bounds = section.getBoundingClientRect();
    const visibleHeight = Math.max(
      0,
      Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0),
    );
    setIsVisible(visibleHeight / sectionHeight >= enterThreshold);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.intersectionRatio >= enterThreshold) {
          setIsVisible(true);
        } else if (entry && entry.intersectionRatio <= exitThreshold) {
          setIsVisible(false);
        }
      },
      { threshold: [exitThreshold, enterThreshold] },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const revealClass = isVisible ? " is-visible" : "";

  return (
    <section
      {...props}
      ref={sectionRef}
      className={`scroll-reveal${revealClass}${className ? ` ${className}` : ""}`}
    />
  );
}
