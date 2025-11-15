"use client";
import React from "react";
import { FaFacebook, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="py-12 mt-20"
      style={{
        backgroundColor: "#575a59", // main color variant dark bg
        color: "#d4d4d4",            // soft text
      }}
    >
      <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
        
        {/* Name + Portfolio */}
        <h2 className="text-4xl font-bold tracking-wide flex justify-center items-center gap-3">
          <span>Nur Hossain Riaz</span>
          <span className="text-[#a4a5a5] text-2xl font-semibold opacity-90">
            | Building Modern Web Experiences
          </span>
        </h2>

        {/* Tagline */}
        <p className="text-[#d4d4d4] text-lg max-w-2xl mx-auto leading-relaxed">
          Full Stack Developer passionate about building modern, smooth and high-quality web experiences.
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-2xl  mt-6">
          {[FaFacebook, FaInstagram, FaYoutube, FaGithub].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="p-3 rounded-full bg-[#6d7473] border border-[#6d7473] text-white hover:bg-[#7b8080] hover:border-[#7b8080] transition-all duration-300 transform hover:-translate-y-1 hover:scale-110"
            >
              <Icon />
            </a>
          ))}
        </div>

        {/* Bottom Line */}
        <div className="pt-6 border-t border-[#6d7473] text-[#d4d4d4] text-sm">
          © {new Date().getFullYear()} Nur Hossain Riaz — All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
