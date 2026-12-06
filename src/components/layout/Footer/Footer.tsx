import ScrollToTopButton from "./ScrollToTopButton";
import Link from "next/link";
import { contact, navLinks } from "@/lib/site";

const propertyTypes = ["Rented houses", "Rented apartments", "Residential buildings", "Property portfolios"];

const Footer = () => {
  return (
    <footer className="  bg-secondaryDarkGray pb-5 pt-10 md:pt-20 text-white">
      <div className="grid md:grid-cols-4 grid-cols-1  mx-auto  px-5 md:px-16 gap-10   max-w-[1600px]">
        <div>
          <div className="flex justify-start pb-5">
            <div className="flex gap-2 w-fit justify-center  items-center">
              <div className="h-auto basis-1/2 ">
                <img className="h-[40px]  w-[40px] float-end" src="/assets/images/logo.svg" alt="" />
              </div>
              <span className="basis-1/2 font-semibold text-5xl">Huurbaken</span>
            </div>
          </div>
          <p className="py-2">
            Huurbaken buys rented residential property directly from its owners — with the tenants and their leases in
            place.
          </p>
        </div>

        <div>
          <h3 className="text-2xl">Navigation</h3>
          <ul className="my-2">
            {navLinks.map((link) => (
              <li className="flex gap-2 my-3" key={link.label}>
                <img src="/assets/images/icons/circlePoint.svg" className="w-[20px]" alt="" />
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl">What We Buy</h3>
          <ul className="my-2">
            {propertyTypes.map((type) => (
              <li className="flex gap-2 my-3" key={type}>
                <img src="/assets/images/icons/circlePoint.svg" className="w-[20px]" alt="" /> <p>{type}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl">Contact</h3>
          <ul className="my-2">
            <li className="my-3">
              <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
            </li>
            <li className="my-3">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li className="my-3">{contact.hours}</li>
          </ul>
        </div>
      </div>

      <div className="w-full relative border-t mt-10 border-t-gray-700">
        <ScrollToTopButton />
      </div>
      <p className="text-center py-10 text-white">© 2026 Huurbaken. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
