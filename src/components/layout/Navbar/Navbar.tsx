"use client";

import { useState, type ReactNode } from "react";
import "./Navbar.css";
import Link from "next/link";
import CallAnytime from "@/components/layout/CallAnytime/CallAnytime";
import { navLinks } from "@/lib/site";

interface NavbarProps {
  /** Rendered inside the hero background, below the bar (the Banner on the homepage). */
  children?: ReactNode;
}

const Navbar = ({ children }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        style={{ backgroundImage: `url('/assets/images/banner-header.jpeg')` }}
        className="relative bg-transparent bg-cover md:bg-cover bg-center bg-no-repeat"
      >
        <div className="custom-bg-for-linear-grad ">
          <div className="navbar bg-primaryDark  md:bg-opacity-50 p-0  text-white  relative z-10">
            <div className="navbar-start h-full ">
              <Link href="/" className="flex gap-2 w-fit p-3 px-5 bg-primaryDark justify-center md:ms-10 items-center">
                <div className="h-auto basis-1/2 ">
                  <img className="h-[40px]  w-[40px] float-end" src="/assets/images/logo.svg" alt="" />
                </div>
                <span className="basis-1/2 font-semibold text-3xl">Huurbaken</span>
              </Link>
            </div>

            <div className="navbar-center hidden lg:flex me-0 md:me-12">
              {/* On large */}
              <ul className="menu menu-horizontal px-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
              <div className="sm:hidden md:block">
                <CallAnytime />
              </div>
            </div>

            <div className="lg:hidden navbar-end">
              <div className="me-2">
                <CallAnytime />
              </div>
              <div className="dropdown relative">
                <button
                  type="button"
                  aria-label="Toggle menu"
                  aria-expanded={open}
                  onClick={() => setOpen(!open)}
                  className="btn btn-ghost lg:hidden"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                    <path d="M3.57031 12H21.5703" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3.57031 6H21.5703" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3.57031 18H21.5703" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/*..................... Drop down on small devices...................  */}
          <div
            id="hiddenNav"
            className={`text-white w-[100vw] z-0 floating-bg p-4 pt-20 lg:hidden absolute top-[0%] ${
              open ? "translate-y-[0px]" : "translate-y-[-600px]"
            } transition-all duration-[1s] delay-0 ease-in-out text-right`}
          >
            <ul className="w-[50vw] md:w-[30vw] float-right menu  menu-vertical ">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {children}
        </div>
      </div>
    </>
  );
};

export default Navbar;
