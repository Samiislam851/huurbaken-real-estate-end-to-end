"use client";

const PlayPromoButton = () => {
  return (
    <div
      onClick={() => {
        console.log("Play video Clicked!!!");
      }}
      className="absolute scale-50 md:scale-100 top-0 left-0 md:top-40 md:left-40 cursor-pointer text-white text-xl font-medium md:hover:scale-110 transition-all ease-in-out duration-300"
    >
      <div className="border border-white border-2 w-fit mx-auto rounded-full">
        <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M34.2272 52.4326L54.0908 41.1362L34.2272 29.8398V52.4326Z"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <p>View Promo Video</p>
    </div>
  );
};

export default PlayPromoButton;
