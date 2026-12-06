"use client";

import PrimaryButton from "@/components/ui/buttons/PrimaryButton";

const LoadMoreButton = () => {
  return (
    <button onClick={() => console.log("load more button clicked")} className="mx-auto w-fit border">
      <PrimaryButton>Load More</PrimaryButton>
    </button>
  );
};

export default LoadMoreButton;
