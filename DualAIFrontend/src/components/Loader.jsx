import React from "react";
import { FaSpinner } from "react-icons/fa";

const Loader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex items-center space-x-2 text-blue-600">
        <FaSpinner className="animate-spin text-4xl" />
        <span className="text-xl font-semibold">Loading...</span>
      </div>
    </div>
  );
};

export default Loader;

