"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type ObserverCallback = () => void;

const callbacks = new Map<Element, ObserverCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = callbacks.get(entry.target);
            if (cb) {
              cb();
              callbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    );
  }
  return sharedObserver;
}

export function Reveal({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "h2" | "p" | "li" | "article";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = getSharedObserver();
    callbacks.set(element, () => setVisible(true));
    observer.observe(element);

    return () => {
      callbacks.delete(element);
      observer.unobserve(element);
    };
  }, []);

  const Element = Tag as "div";

  return (
    <Element
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`rv ${visible ? "in" : ""} ${className}`.trim()}
    >
      {children}
    </Element>
  );
}
