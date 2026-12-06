import Banner from "@/components/home/Banner/Banner";
import OurServices from "@/components/home/OurServices/OurServices";
import AboutOurCompany from "@/components/home/AboutOurCompany/AboutOurCompany";
import HowWeWork from "@/components/home/HowWeWork/HowWeWork";
import Comparison from "@/components/home/Comparison/Comparison";
import LegalPoints from "@/components/home/LegalPoints/LegalPoints";
import KeyFigures from "@/components/home/KeyFigures/KeyFigures";
import Team from "@/components/home/Team/Team";
import Reviews from "@/components/home/Reviews/Reviews";
import ContactInfo from "@/components/home/ContactInfo/ContactInfo";

export default function Home() {
  return (
    <div className="overflow-custom-hidden font-Saira">
      <Banner />
      <OurServices />
      <HowWeWork />
      <Comparison />
      <KeyFigures />
      <AboutOurCompany />
      <Team />
      <Reviews />
      <LegalPoints />
      <ContactInfo />
    </div>
  );
}
