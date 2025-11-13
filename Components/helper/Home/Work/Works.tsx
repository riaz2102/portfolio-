import React from "react";

const Works = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
        <h2 className="text-3xl font-semibold text-cyan-300">
          Projects Loading...
        </h2>
        <p className="text-gray-400">Soon you’ll see my recent works here!</p>
      </div>
    </div>
  );
};

export default Works;
