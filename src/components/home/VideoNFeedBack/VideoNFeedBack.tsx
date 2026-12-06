import ArrowLineRight from "@/components/ui/decorations/ArrowLineRight";
import ArrowLineLeft from "@/components/ui/decorations/ArrowLineLeft";
import PlayPromoButton from "./PlayPromoButton";

const VideoNFeedBack = () => {
  return (
    <div className="overflow-visible pb-40">
      <div className="relative pt-5 pb-16 w-full">
        <div className="flex">
          <div className=" w-full ">
            <div className="scale-50 translate-x-[-30%] md:translate-x-0 md:scale-100  ">
              <ArrowLineRight />
            </div>
          </div>
          <div className=" w-full flex justify-end pt-10 md:pt-36 ">
            <div className="scale-75 md:scale-100 md:translate-x-0  ">
              <ArrowLineLeft />
            </div>
          </div>
        </div>
        <div className="absolute bottom-16   px-5 md:px-16   max-w-[1600px] mx-auto">
          <div className="flex gap-2">
            <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
            <h3 className="text-xl md:text-3xl my-2 font-semibold z-10">Video &amp; Feedback</h3>
          </div>
          <h2 className="text-2xl md:text-5xl md:py-5 font-medium md:font-bold">
            Let&apos;s See The Video &amp; <br />
            What Client Say About Our Project
          </h2>
        </div>
      </div>

      <div className="relative overflow-visible">
        <div>
          {/* <video className='w-full' src=""></video> */}
          <img src="/assets/images/video.jpeg" className="w-full" alt="" />
        </div>

        <PlayPromoButton />

        <div className="absolute scale-75 md:scale-125 z-[1000] bottom-[-170px] md:hover:right-48 md:hover:bottom-[-40px] md:bottom-[-70px]  w-60 md:w-96 h-auto right-2 md:right-40 bg-white rounded-lg transition-all ease-in-out duration-500 shadow-md   hover:shadow-2xl py-8 text-center">
          <h2 className="text-xl font-semibold text-gray-800 pb-2 border-b border-primaryDonkeyBrown">
            What Clients Say
          </h2>

          <p className="text-gray-600 p-3 mb-2">
            &quot;Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in mauris at sem.
          </p>
          <img
            src="/assets/images/instructor1.jpeg"
            alt="Client"
            className="mx-auto mb-2 md:mb-4 rounded-full h-16 w-16 object-cover"
          />

          <p className="text-lg font-semibold text-indigo-600 mb-1">John Doe</p>

          <p className="text-gray-500">Web Developer</p>
        </div>
      </div>
    </div>
  );
};

export default VideoNFeedBack;
