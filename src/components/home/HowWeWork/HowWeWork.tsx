import ArrowLineRight from "@/components/ui/decorations/ArrowLineRight";
import SingleLine from "@/components/ui/decorations/SingleLine";
import HowWeWorkChildrenComponent, {
  type WorkingStep,
} from "@/components/home/HowWeWorkChildrenComponent/HowWeWorkChildrenComponent";

const steps: WorkingStep[] = [
  {
    image: "/assets/images/visit-project.png",
    title: "Share Your Property",
    description: "Tell us the property type, address and rental situation. No account needed.",
  },
  {
    image: "/assets/images/planningDesign.png",
    title: "We Review It",
    description: "Our team assesses the details and contacts you to discuss any questions.",
  },
  {
    image: "/assets/images/project-sketch.png",
    title: "Receive An Offer",
    description: "You get a clear, non-binding offer and decide in your own time.",
  },
  {
    image: "/assets/images/startworking.png",
    title: "Sign At The Notary",
    description: "Once you accept, we arrange the notary appointment and the transfer.",
  },
];

const HowWeWork = () => {
  return (
    <div id="how-it-works" className="scroll-mt-10 bg-secondaryDarkGray text-white py-10">
      <div className="px-5 md:px-16   max-w-[1600px] mx-auto">
        <div className="flex justify-center">
          <div className="basis-[30%] md:basis-1/2">
            <div className="scale-50 md:scale-100">
              <ArrowLineRight />
            </div>
          </div>

          <div className="basis-[70%] md:basis-1/2 bottom-10   px-5 md:px-16   max-w-[1600px] mx-auto">
            <div className="flex gap-2">
              <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
              <h3 className="text-xl md:text-3xl my-2 font-semibold z-10">How It Works</h3>
            </div>
            <h2 className="text-2xl md:text-5xl md:py-5 font-medium md:font-bold">
              Four Steps From <br />
              Inquiry To Sale
            </h2>
          </div>
        </div>

        <div className="relative pt-16">
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 z-[100]">
            {steps.map((data, i) => (
              <HowWeWorkChildrenComponent key={i} i={i + 1} data={data} />
            ))}
          </div>

          <div className=" absolute top-5 z-[5]">
            <SingleLine />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowWeWork;
