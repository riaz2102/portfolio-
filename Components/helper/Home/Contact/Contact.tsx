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
      id="contact"
      className="py-20"
      style={{ backgroundColor: "#575a59", color: "#d4d4d4" }} // darkened main color bg
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <div className="space-y-6">
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight text-[#d4d4d4]">
            Let’s Connect & Build <br /> Something Great!
          </h2>
          <p className="text-[#d4d4d4] text-lg leading-relaxed">
            I’m always excited to collaborate on new projects. Drop a message and let’s talk about ideas, code, and creativity.
          </p>

          <div className="space-y-3 mt-6">
            <p className="flex items-center gap-3 text-lg text-[#d4d4d4]">
              <FaPhoneAlt className="text-[#6d7473]" /> +880 17XX-XXXXXX
            </p>
            <p className="flex items-center gap-3 text-lg text-[#d4d4d4]">
              <FaEnvelope className="text-[#6d7473]" /> riaz@example.com
            </p>
            <p className="flex items-center gap-3 text-lg text-[#d4d4d4]">
              <FaMapMarkerAlt className="text-[#6d7473]" /> Azimpur, Dhaka, Bangladesh
            </p>
          </div>

          {/* Social Links */}
          <div className="flex gap-5 text-2xl mt-6">
            {[FaFacebook, FaInstagram, FaYoutube, FaGithub].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="text-[#d4d4d4] hover:text-[#6d7473] transition-transform transform hover:scale-110"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-[#4b4e4d] p-10 rounded-2xl shadow-xl border border-[#6d7473] backdrop-blur-md">
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 rounded-lg bg-[#6d7473] border border-[#6d7473] text-white focus:border-[#a0a3a2] focus:ring-2 focus:ring-[#a0a3a2] focus:outline-none transition-all duration-300"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 rounded-lg bg-[#6d7473] border border-[#6d7473] text-white focus:border-[#a0a3a2] focus:ring-2 focus:ring-[#a0a3a2] focus:outline-none transition-all duration-300"
            />
            <input
              type="text"
              placeholder="Mobile Number"
              className="w-full p-3 rounded-lg bg-[#6d7473] border border-[#6d7473] text-white focus:border-[#a0a3a2] focus:ring-2 focus:ring-[#a0a3a2] focus:outline-none transition-all duration-300"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-[#6d7473] border border-[#6d7473] text-white focus:border-[#a0a3a2] focus:ring-2 focus:ring-[#a0a3a2] focus:outline-none transition-all duration-300"
            ></textarea>

            {/* Send Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 bg-[#6d7473] text-[#d4d4d4]"
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#7b8080")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#6d7473")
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
