import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-black bg-opacity-90 shadow-lg"
          : "bg-gray-700 bg-opacity-50"
      }`}
    >
      <Link to="/" className="text-white font-bold text-2xl">
        TravelTime
      </Link>

      {/* Desktop Nav */}
      <ul className="hidden md:flex space-x-6 text-white font-medium">
        <li>
          <Link to="/" className="hover:text-accent">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-accent">
            About
          </Link>
        </li>
        <li>
          <Link to="/destinations" className="hover:text-accent">
            Destinations
          </Link>
        </li>
        <li>
          <Link to="/tours" className="hover:text-accent">
            Tours
          </Link>
        </li>
        <li>
          <Link to="/gallery" className="hover:text-accent">
            Gallery
          </Link>
        </li>
        <li>
          <Link to="/blog" className="hover:text-accent">
            Blog
          </Link>
        </li>
        <li>
          <Link to="/contactus" className="hover:text-accent">
            Contact
          </Link>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <div
        className="md:hidden text-white text-2xl cursor-pointer"
        onClick={toggleMenu}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-black bg-opacity-95 text-white flex flex-col items-center py-6 space-y-4 md:hidden z-40">
          <Link to="/" className="hover:text-accent" onClick={toggleMenu}>
            Home
          </Link>
          <Link to="/about" className="hover:text-accent" onClick={toggleMenu}>
            About
          </Link>
          <Link
            to="/destinations"
            className="hover:text-accent"
            onClick={toggleMenu}
          >
            Destinations
          </Link>
          <Link to="/tours" className="hover:text-accent" onClick={toggleMenu}>
            Tours
          </Link>
          <Link
            to="/gallery"
            className="hover:text-accent"
            onClick={toggleMenu}
          >
            Gallery
          </Link>
          <Link to="/blog" className="hover:text-accent" onClick={toggleMenu}>
            Blog
          </Link>
          <Link
            to="/contactus"
            className="hover:text-accent"
            onClick={toggleMenu}
          >
            Contact
          </Link>
          <Link
            to="/"
            className="bg-accent text-white px-4 py-2 rounded hover:bg-orange-700 transition duration-300"
            onClick={toggleMenu}
          >
            Get Started
          </Link>
        </div>
      )}

      {/* Get Started (Desktop) */}
      <div className="hidden md:block">
        <Link
          to="/"
          className="bg-accent text-white px-4 py-2 rounded hover:bg-orange-700 transition duration-300"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
