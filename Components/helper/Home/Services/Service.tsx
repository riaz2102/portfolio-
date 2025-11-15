"use client";
import React, { JSX, useEffect, useState } from "react";
import { FaLaptopCode, FaServer, FaPaintBrush, FaRocket } from "react-icons/fa";

type Service = {
  id: number;
  icon: string;
  title: string;
  description: string;
};

const iconMap: { [key: string]: JSX.Element } = {
  FaLaptopCode: <FaLaptopCode className="w-10 h-10 text-[#E8E8E8] mb-4" />,
  FaServer: <FaServer className="w-10 h-10 text-[#E8E8E8] mb-4" />,
  FaPaintBrush: <FaPaintBrush className="w-10 h-10 text-[#E8E8E8] mb-4" />,
  FaRocket: <FaRocket className="w-10 h-10 text-[#E8E8E8] mb-4" />,
};

const ServiceSection = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch("/Services.json")
      .then((res) => res.json())
      .then((data) => setServices(data));
  }, []);

  return (
    <div
      id="services"  
      className="py-20"
      style={{ backgroundColor: "#6d7473", color: "#E8E8E8" }}
    >
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">My Services</h2>

        <p className="text-[#E8E8E8] mb-12">
          Here are some of the services I offer to help bring your ideas to
          life.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
              style={{ backgroundColor: "#575A59" }} // card background
            >
              {iconMap[service.icon]}
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-[#E8E8E8]">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceSection;
