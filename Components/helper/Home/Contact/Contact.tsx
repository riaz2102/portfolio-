"use client";
import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaGithub,
} from "react-icons/fa";

const ContactSection = () => {
  return (
    <section
      className="py-20"
      style={{
        background: "linear-gradient(135deg, #0c0c2e 0%, #1a1a4d 100%)",
        color: "white",
      }}
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* ---------- LEFT SIDE ---------- */}
        <div className="space-y-6">
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
            Let’s Connect and Build <br /> Something Awesome!
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            I’m always excited to collaborate on new projects. Drop a message and let’s talk about ideas, code, and creativity.
          </p>

          <div className="space-y-3 text-gray-300 mt-6">
            <p className="flex items-center gap-3 text-lg">
              <FaPhoneAlt className="text-cyan-400" /> +880 17XX-XXXXXX
            </p>
            <p className="flex items-center gap-3 text-lg">
              <FaEnvelope className="text-cyan-400" /> riaz@example.com
            </p>
            <p className="flex items-center gap-3 text-lg">
              <FaMapMarkerAlt className="text-cyan-400" /> Azimpur, Dhaka, Bangladesh
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-5 text-2xl mt-6">
            {[FaFacebook, FaInstagram, FaYoutube, FaGithub].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="hover:text-cyan-400 transition-transform transform hover:scale-110"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* ---------- RIGHT SIDE ---------- */}
        <div className="bg-[#14143a] p-10 rounded-2xl shadow-xl border border-[#2a2a6b] backdrop-blur-md">
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 rounded-lg bg-[#1d1d50] border border-[#36367a] text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 rounded-lg bg-[#1d1d50] border border-[#36367a] text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
            />
            <input
              type="text"
              placeholder="Mobile Number"
              className="w-full p-3 rounded-lg bg-[#1d1d50] border border-[#36367a] text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-[#1d1d50] border border-[#36367a] text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300"
            ></textarea>

            {/* Send Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
              style={{
                backgroundColor: "#2d3b8f", 
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#3b4acc") 
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#2d3b8f")
              }
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
