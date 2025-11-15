import React from "react";

const Works = () => {
  return (
    <div id="works" style={{ backgroundColor: "#5e6463" }} className="py-20">
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-8 h-8 border-4 border-gray-100 border-t-transparent rounded-full animate-spin"></div>

        <h2 className="text-3xl font-semibold" style={{ color: "#E8E8E8" }}>
          Projects Loading...
        </h2>

        <p style={{ color: "#d0d7d6" }}>
          Soon you’ll see my recent works here!
        </p>
      </div>
    </div>
  );
};

export default Works;
