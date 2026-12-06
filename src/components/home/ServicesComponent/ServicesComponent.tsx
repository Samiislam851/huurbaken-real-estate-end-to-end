import Link from "next/link";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { primaryCtaHref } from "@/lib/site";
import "./ServicesComponents.css";

export interface Service {
  image: string;
  title: string;
  description: string;
}

interface ServicesComponentProps {
  data: Service;
  index: number;
}

const ServicesComponent = ({ data, index }: ServicesComponentProps) => {
  return (
    <div className=" border border-primaryDonkeyBrown p-6 hover:rounded-lg md:hover:scale-105 hover:shadow-lg transition-all duration-500 ease-in-out ">
      <div className="flex items-start  justify-between">
        <div className="w-[20%] md:w-[50%]">
          <img className="w-full" src={data.image} alt="" />
        </div>
        <div className="text-4xl md:text-7xl font-bold outlined-text stroked-text ">0{index}</div>
      </div>

      <h3 className="text-3xl font-medium md:text-5xl md:font-bold py-2">{data.title}</h3>
      <p className=" py-2">{data.description}</p>
      <Link href={primaryCtaHref} className="inline-block">
        <PrimaryButton>Check suitability</PrimaryButton>
      </Link>
    </div>
  );
};

export default ServicesComponent;
