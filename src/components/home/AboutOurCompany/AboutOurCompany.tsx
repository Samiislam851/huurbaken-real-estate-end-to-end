const points = [
  "Sell with tenants in place — existing leases continue unchanged",
  "One direct buyer: no estate agent, no viewings for your tenants",
  "A clear, non-binding offer before anything is agreed",
  "Your details and your tenants' details handled discreetly",
];

const AboutOurCompany = () => {
  return (
    <div id="about" className="scroll-mt-10 bg-secondaryAshGray bg-opacity-40">
      <div className="flex flex-col md:flex-row gap-5 justify-center items-center py-20 px-5 md:px-16 w-full  max-w-[1600px] mx-auto">
        <div className="basis-1/2 w-full">
          <img
            src="/assets/images/woodiness-house.jpeg"
            className="w-full h-[315px] object-cover"
            alt="Residential property"
          />
        </div>
        <div className="basis-1/2">
          <div className="flex gap-2">
            <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
            <h3 className="text-xl md:text-3xl my-2 font-semibold z-10">Why Huurbaken</h3>
          </div>
          <h2 className="text-2xl md:text-4xl md:py-5 font-medium md:font-bold">
            A straightforward sale <br />
            for rented property
          </h2>

          <p className="py-2">
            Rented property is often hard to sell on the open market. We specialise in exactly these properties, so
            occupied homes are what we look for, not a complication.
          </p>
          <ul className="my-6">
            {points.map((point, i) => (
              <li className="flex gap-2 my-3" key={i}>
                <img src="/assets/images/icons/circlePoint.svg" className="w-[20px]" alt="" /> {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutOurCompany;
