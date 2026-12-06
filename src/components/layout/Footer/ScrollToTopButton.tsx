"use client";

import { useLenis } from "lenis/react";

const ScrollToTopButton = ({ label }: { label: string }) => {
  const lenis = useLenis();

  function scrollToTop() {
    // Same eased glide as wheel scrolling; plain jump if Lenis is off (reduced motion).
    if (lenis) lenis.scrollTo(0, { immediate: lenis.prefersReducedMotion });
    else window.scrollTo({ top: 0 });
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={scrollToTop}
      className="cursor-pointer animate-bounce absolute  top-[-13px] p-2 bg-brandLight rounded-full left-1/2 -translate-x-[70%] translate-y-[-50%]"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M18 15L12 9L6 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
};

export default ScrollToTopButton;
