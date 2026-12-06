import "./HowWeWorkChildrenComponent.css";

export interface WorkingStep {
  image: string;
  title: string;
  description: string;
}

interface HowWeWorkChildrenComponentProps {
  data: WorkingStep;
  i: number;
}

const HowWeWorkChildrenComponent = ({ data, i }: HowWeWorkChildrenComponentProps) => {
  return (
    <div className="p-5 relative">
      <div className="flex flex-col gap-2 items-center justify-center text-center z-[100]">
        <div className="w-[80px] h-[80px] md:w-[130px] md:h-[130px] shrink-0 p-4 md:p-6 bg-white rounded-full flex items-center justify-center overflow-hidden">
          <img src={data.image} className="w-full h-full object-contain" alt="" />
        </div>
        <div>
          <h3 className="text-xl py-2">{data.title}</h3>
        </div>

        <p className="text-base"> {data.description}</p>
      </div>
      <div className="absolute top-[-20px]">
        <h3 className="stroked-text1 text-4xl md:text-6xl"> 0{i}</h3>
      </div>
    </div>
  );
};

export default HowWeWorkChildrenComponent;
