import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { contact } from "@/lib/site";

const ContactInfo = () => {
  return (
    <div id="contact" className="scroll-mt-10 border-t-primaryDonkeyBrown border-t-2 pt-2 mt-24">
      <div className="px-5 md:px-16 pt-16 max-w-[1600px] mx-auto text-center">
        <h2 className="text-2xl md:text-5xl font-medium md:font-bold">Own a rented property?</h2>
        <p className="pt-4 pb-8 md:w-1/2 mx-auto">
          Tell us about it. Call or email us with the property type, location and rental situation, and we will get back
          to you to discuss it — without obligation.
        </p>
        <a href={`mailto:${contact.email}?subject=Property%20inquiry`} className="inline-block">
          <PrimaryButton>
            <span className="uppercase">Discuss your property</span>
          </PrimaryButton>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3  mx-auto  px-5 md:px-16   max-w-[1600px]">
        <div className=" p-5 md:p-20">
          <div className="flex flex-col items-start justify-center gap-2 text-start w-fit mx-auto">
            <img src="/assets/images/icons/two-bars.svg" alt="" />
            <h3 className="text-primaryDonkeyBrown md:text-2xl">Phone</h3>
            <a href={`tel:${contact.phoneHref}`} className="md:text-2xl">
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="md:border-x-2 md:border-x-primaryDonkeyBrown p-5 md:p-20">
          <div className="flex flex-col items-start justify-center gap-2 text-start w-fit mx-auto">
            <img src="/assets/images/icons/two-bars.svg" alt="" />
            <h3 className="text-primaryDonkeyBrown md:text-2xl">Email</h3>
            <a href={`mailto:${contact.email}`} className="md:text-2xl">
              {contact.email}
            </a>
          </div>
        </div>
        <div className=" p-5 md:p-20">
          <div className="flex flex-col items-start justify-center gap-2 text-start w-fit mx-auto">
            <img src="/assets/images/icons/two-bars.svg" alt="" />
            <h3 className="text-primaryDonkeyBrown md:text-2xl">Office Hours</h3>
            <p className="md:text-2xl">{contact.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
