import Link from "next/link";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import "./ServicesComponents.css";

export interface Service {
  image: string;
  title: string;
  description: string;
}

interface ServicesComponentProps {
  data: Service;
  index: number;
  ctaHref: string;
  ctaLabel: string;
}

const ServicesComponent = ({ data, index, ctaHref, ctaLabel }: ServicesComponentProps) => {
  return (
    <div className="flex h-full flex-col border border-brand p-6 hover:rounded-lg md:hover:scale-105 hover:shadow-lg transition-all duration-500 ease-in-out">
      <div className="flex items-start  justify-between">
        <div className="w-[20%] md:w-[50%]">
          <img className="w-full" src={data.image} alt="" />
        </div>
        <div className="text-4xl md:text-7xl font-bold outlined-text stroked-text ">0{index}</div>
      </div>
      <h3 className="text-3xl font-medium md:text-5xl md:font-bold py-2">{data.title}</h3>
      <p className=" py-2">{data.description}</p>
      {/* mt-auto pushes the button to the bottom, so it lines up across cards of different heights */}
      <Link href={ctaHref} className="mx-auto mt-auto block w-fit pt-2">
        <PrimaryButton>{ctaLabel}</PrimaryButton>
      </Link>
    </div>
  );
};

export default ServicesComponent;
