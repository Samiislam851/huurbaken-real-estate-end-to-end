import { contact } from "@/lib/site";

const CallAnytime = () => {
  return (
    <a href={`tel:${contact.phoneHref}`}>
      <div className="h-full flex items-center gap-2 w-fit justify-center">
        <div className=" ">
          <div className=" rounded-full  p-3 bg-gray-200">
            <img src="/assets/images/icons/call.svg" alt="" className="max-h-full max-w-full" />
          </div>
        </div>

        <div className="">
          <div className="flex flex-col items-center justify-center">
            <div className="w-fit "> Call us</div>
            <div className="font-light text-sm ">{contact.phone}</div>
          </div>
        </div>
      </div>
    </a>
  );
};

export default CallAnytime;
