import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle the mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Title */}
        <h1 className="text-white text-2xl font-bold">Dual AI</h1>

        {/* Hamburger Menu (Visible on md and smaller) */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-white focus:outline-none z-50"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Desktop Menu - Visible on larger screens */}
        <div className="hidden md:flex space-x-4">
          <Link to="/" className="text-white hover:text-gray-200">
            Home
          </Link>
          <Link to="/profile" className="text-white hover:text-gray-200">
            Profile
          </Link>
          <Link to="/pricing" className="text-white hover:text-gray-200">
            Pricing
          </Link>
          
          <Link to="/chat" className="text-white hover:text-gray-200">
            Chat
          </Link>
          <Link to="/images" className="text-white hover:text-gray-200">
            Images
          </Link>
        </div>
      </div>

      {/* Mobile Menu - Slides in from right */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 sm:w-1/3 bg-blue-700 transition-transform duration-300 ease-in-out z-40 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Mobile Links */}
        <div className="flex flex-col space-y-6 p-6 mt-12">
          <Link
            to="/"
            className="text-white hover:text-gray-200"
            onClick={toggleMenu}
          >
            Home
          </Link>
          <Link
            to="/profile"
            className="text-white hover:text-gray-200"
            onClick={toggleMenu}
          >
            Profile
          </Link>
          <Link to="/pricing" className="text-white hover:text-gray-200">
            Pricing
          </Link>
          
          <Link
            to="/chat"
            className="text-white hover:text-gray-200"
            onClick={toggleMenu}
          >
            Chat
          </Link>
          <Link
            to="/images"
            className="text-white hover:text-gray-200"
            onClick={toggleMenu}
          >
            Images
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
