import ArrowLineLeft from "@/components/ui/decorations/ArrowLineLeft";
import ServicesComponent, { type Service } from "@/components/home/ServicesComponent/ServicesComponent";

const propertyTypes: Service[] = [
  {
    image: "/assets/images/house.png",
    title: "Houses",
    description: "Single-family homes that are let to tenants, including houses with long-running leases.",
  },
  {
    image: "/assets/images/interior.png",
    title: "Apartments",
    description: "Individual rented apartments, whether you own one unit or several in the same building.",
  },
  {
    image: "/assets/images/homedecor.png",
    title: "Buildings & Portfolios",
    description: "Whole residential buildings and portfolios, fully let, partly let or with vacant units.",
  },
];

const OurServices = () => {
  return (
    <div id="what-we-buy" className="scroll-mt-10 px-5 md:px-16   max-w-[1600px] mx-auto">
      <div className="relative my-24  z-[100]">
        <div className="absolute scale-[.4] md:scale-100 right-[-80%] top-[-10%]  md:right-[-10%] z-[-100]">
          <div className=" md:w-full">
            <ArrowLineLeft />
          </div>
        </div>

        <div className="z-[100] ">
          <div className="flex gap-2">
            <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
            <h3 className="text-xl md:text-3xl font-semibold z-10">What We Buy</h3>
          </div>

          <h2 className="text-2xl md:text-5xl md:py-5 font-medium md:font-bold">
            Rented Residential Property, <br />
            Tenants Included
          </h2>

          <div className="grid grid-cols-1  pt-10 md:grid-cols-3 gap-5">
            {propertyTypes.map((data, index) => (
              <ServicesComponent key={index} data={data} index={index + 1} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
