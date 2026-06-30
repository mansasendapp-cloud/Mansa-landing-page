// SwipeHint.tsx — small "swipe to see more" affordance for horizontal scrollers.
// Tracks the scroll position of a sibling scroll container and points a hand
// icon right (more content ahead) or left (scrolled to the end, going back).

import { useEffect, useRef, useState } from "react";

interface SwipeHintProps {
  /** Ref to the scrollable container this hint is tracking. */
  scrollRef: React.RefObject<HTMLDivElement | null>;
  /** Optional className to control spacing/position from the parent. */
  className?: string;
}

export default function SwipeHint({ scrollRef, className = "" }: SwipeHintProps) {
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = scrollRef?.current;
    if (!el) return;

    const handleScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setAtEnd(false);
        return;
      }
      const progress = el.scrollLeft / maxScroll;
      setAtEnd(progress > 0.9);
    };

    handleScroll();
    el.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      el.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [scrollRef]);

  return (
    <div className={`md:hidden flex flex-col items-center gap-1.5 ${className}`}>
      <svg
        className={`w-6 h-6 text-[#1c75bc] animate-swipe-hint ${atEnd ? "is-flipped" : ""}`}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Pointing hand / index finger */}
        <path
          d="M9 11.5V5.5a1.5 1.5 0 0 1 3 0v5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 11V4a1.5 1.5 0 0 1 3 0v7"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 11.5V6.5a1.5 1.5 0 0 1 3 0v8.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 13V9.5a1.5 1.5 0 0 1 3 0V14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 13c0 4.5 2.5 7.5 7 7.5 4 0 5.5-2.2 5.5-5.5v-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[10px] font-medium tracking-wide text-gray-400">
        Swipe
      </span>
    </div>
  );
}
