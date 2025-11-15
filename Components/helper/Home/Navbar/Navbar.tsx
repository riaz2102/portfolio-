"use client";
import { Navlinks } from "@/constant/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BiDownload } from "react-icons/bi";
import { HiBars3BottomRight } from "react-icons/hi2";
import { PiCodesandboxLogoFill } from "react-icons/pi";

type props = {
  openNav: () => void;
};

const Navbar = ({ openNav }: props) => {
  const [navbg, setnavbg] = useState(false);

  useEffect(() => {
    const handler = () => {
      if (window.scrollY >= 90) setnavbg(true);
      else setnavbg(false);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className={`fixed top-0 left-0 w-full transition-all duration-200 
        ${navbg ? "bg-[#a9aaadd9] shadow-md" : "bg-transparent"} 
        h-[12vh] z-[1000]`}
    >
      <div className="flex items-center justify-between container mx-auto">
        {/* logo */}
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-10 h-10 bg-[#D4D4D4] rounded-full flex items-center justify-center flex-col">
            <PiCodesandboxLogoFill className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl hidden sm:block md:text-2xl text-[#414242] font-bold">
            Nur Hossain Riaz
          </h1>
        </div>

        {/* Navlinks */}
        <div className="hidden lg:flex items-center space-x-10">
          {Navlinks.map((link) => (
            <Link
              key={link.id}
              href={link.url} // use anchor
              onClick={(e) => {
                e.preventDefault(); // stop Next.js route
                scrollToSection(link.url); // scroll to section
              }}
              className="text-base hover:text-[#D4D4D4] text-[#414242] font-medium transition duration-200 cursor-pointer"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* button */}
        <div className="flex items-center space-x-4">
          <button className="px-8 py-3.5 text-sm cursor-pointer rounded-lg bg-[#575A59] hover:bg-[#3A3F3E] transition-all duration-300 text-white flex items-center space-x-2 mt-2">
            <BiDownload className="w-5 h-5" />
            <span>Download Cv</span>
          </button>

          {/* burger menu */}
          <HiBars3BottomRight
            onClick={openNav}
            className="w-8 h-8 cursor-pointer text-white lg:hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
