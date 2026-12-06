"use client";

const ScrollToTopButton = () => {
  function scrollToTop() {
    // Scroll to the top of the page smoothly
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div
      onClick={scrollToTop}
      className="cursor-pointer animate-bounce absolute  top-[-13px] p-2 bg-primaryDonkeyBrown rounded-full left-1/2 -translate-x-[70%] translate-y-[-50%]"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M18 15L12 9L6 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

export default ScrollToTopButton;
