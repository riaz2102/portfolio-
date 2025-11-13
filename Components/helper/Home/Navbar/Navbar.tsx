"use client"
import { Navlinks } from "@/constant/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { BiDownload } from "react-icons/bi";
import { HiBars3BottomRight } from "react-icons/hi2";
import { PiCodesandboxLogoFill } from "react-icons/pi";

type props= {
  openNav:()=> void;
}

const Navbar = ({openNav}:props) => {
  const [navbg,setnavbg]= useState(false);
  useEffect(()=>{
    const handler =()=>{
      if(window.scrollY >=90)setnavbg(true);
      if(window.scrollY <90)setnavbg(false);
    };

    window.addEventListener("scroll",handler);
    return ()=> window.addEventListener("scroll",handler);

} ,[]);
  return (
    <div className={`transition-all ${navbg? 'bg-[#0f142ed9] shadow-md':"fixed"} duration-200 h-[12vh]  fixed w-full`}>
      <div className="flex items-center justify-between  container mx-auto">
        {/* logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-col">
            <PiCodesandboxLogoFill className="w-5 h-5 text-black" />
          </div>
          <h1 className="text-xl hidden sm:block md:text-2xl text-white font-bold">
            Nur Hossain Riaz
          </h1>
        </div>
        {/* Navlink */}
        <div className="hidden lg:flex items-center space-x-10">
          {Navlinks.map((link) => {
            return (
              <Link
                key={link.id}
                href={link.url}
                className="text-base hover:text-cyan-300 text-white font-medium transition duration-200"
              >
                <p>{link.label}</p>
              </Link>
            );
          })}
        </div>
        {/* button */}
        <div className="flex items-center space-x-4 ">
          <button className="px-8 py-3.5 text-sm cursor-pointer rounded-lg bg-blue-800 hover:bg-blue-900 transition-all duration-300 text-white flex items-center space-x-2 mt-2">
            <BiDownload className="w-5 h-5" />
            <span>Download Cv</span>
          </button>
          {/* burger menu */}
        <HiBars3BottomRight onClick={openNav} className="w-8 h-8 cursor-pointer text-white lg:hidden"/>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
