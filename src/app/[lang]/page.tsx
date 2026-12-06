import Banner from "@/components/home/Banner/Banner";
import OurServices from "@/components/home/OurServices/OurServices";
import AboutOurCompany from "@/components/home/AboutOurCompany/AboutOurCompany";
import HowWeWork from "@/components/home/HowWeWork/HowWeWork";
import ContactInfo from "@/components/home/ContactInfo/ContactInfo";

export default function Home() {
  return (
    <div className="overflow-custom-hidden font-Saira">
      <Banner />
      <OurServices />
      <HowWeWork />
      <AboutOurCompany />
      <ContactInfo />
    </div>
  );
}
