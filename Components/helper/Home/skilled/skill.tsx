"use client";
import React from "react";
import { FaJs, FaReact, FaNode, FaDatabase } from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress } from "react-icons/si";

const skills = [
  { id: 1, name: "JavaScript", icon: <FaJs className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 90 },
  { id: 2, name: "TypeScript", icon: <SiTypescript className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 85 },
  { id: 3, name: "React", icon: <FaReact className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 90 },
  { id: 4, name: "Next.js", icon: <SiNextdotjs className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 85 },
  { id: 5, name: "Node.js", icon: <FaNode className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 80 },
  { id: 6, name: "Express", icon: <SiExpress className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 75 },
  { id: 7, name: "Tailwind CSS", icon: <SiTailwindcss className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 85 },
  { id: 8, name: "MongoDB", icon: <FaDatabase className="w-10 h-10 mb-2" style={{ color: "#E8E8E8" }} />, percent: 80 },
];

const SkillSection = () => {
  return (
    <div id="skills" className="py-20" style={{ backgroundColor: "#6d7473", color: "#D4D4D4" }}>
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-center">My Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center text-center 
                         hover:-translate-y-3 hover:rotate-3 transition-transform duration-300 cursor-pointer"
              style={{ backgroundColor: "#575A59" }}
            >
              {skill.icon}
              <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
              <p className="text-[#D4D4D4]">{skill.percent}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillSection;
