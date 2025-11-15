"use client";
import React from "react";
import { FaLaptopCode, FaServer, FaReact, FaSchool, FaGraduationCap, FaBook } from "react-icons/fa";

const workExperience = [
  {
    id: 1,
    icon: <FaLaptopCode className="w-8 h-8 text-[#E8E8E8] mb-2" />,
    title: "Full Stack Developer",
    description: "Building end-to-end web applications using Next.js, Node.js, and MongoDB."
  },
  {
    id: 2,
    icon: <FaReact className="w-8 h-8 text-[#E8E8E8] mb-2" />,
    title: "Frontend Developer",
    description: "Creating responsive and interactive UI with React, Tailwind CSS, and TypeScript."
  },
  {
    id: 3,
    icon: <FaServer className="w-8 h-8 text-[#E8E8E8] mb-2" />,
    title: "Backend Developer",
    description: "Developing robust backend APIs and database management using Node.js & Express."
  },
];

const education = [
  {
    id: 1,
    icon: <FaBook className="w-8 h-8 text-[#E8E8E8] mb-2" />,
    school: "Police Lines School,Feni",
    group: "General",
    exam: "Junior School Certificate (JSC)",
    year: "2018",
  },
  {
    id: 2,
    icon: <FaSchool className="w-8 h-8 text-[#E8E8E8] mb-2" />,
    school: "Police Lines School ,Feni",
    group: "Science",
    exam: "Senior School Certificate (SSC)",
    year: "2021",
  },
  {
    id: 3,
    icon: <FaGraduationCap className="w-8 h-8 text-[#E8E8E8] mb-2" />,
    school: "Feni Polytechnic Institute",
    group: "Computer Science & Technology (CSE)",
    exam: "Diploma",
    year: "2026",
  },
];

const ResumeSection = () => {
  return (
    <div
      id="resume"  // <-- এই লাইনটা যুক্ত করো
      className="py-20"
      style={{ backgroundColor: "#6d7473", color: "#E8E8E8" }}
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-12">
        
        {/* Work Experience */}
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center lg:text-left">My Works Experience</h2>
          <div className="grid grid-cols-1 gap-6">
            {workExperience.map((work) => (
              <div
                key={work.id}
                className="p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 h-full flex flex-col"
                style={{ backgroundColor: "#575A59" }}  // card background
              >
                {work.icon}
                <h3 className="text-xl font-semibold mb-2">{work.title}</h3>
                <p className="text-[#E8E8E8] flex-1">{work.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center lg:text-left">My Education</h2>
          <div className="grid grid-cols-1 gap-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 h-full flex flex-col"
                style={{ backgroundColor: "#575A59" }}  // card background
              >
                <div className="flex items-center mb-2">
                  {edu.icon}
                  <span className="ml-2 font-semibold text-lg text-[#E8E8E8]">{edu.school}</span>
                </div>
                <p className="text-[#E8E8E8] text-sm mb-1">{edu.group}</p>
                <p className="text-[#E8E8E8] font-medium">{edu.exam}</p>
                <p className="text-[#E8E8E8] text-sm">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResumeSection;
