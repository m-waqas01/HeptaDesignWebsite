import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative z-10 bottom-0 w-full bg-gray-900 text-gray-300  shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1: Brand Info */}
        <div>
          <h2 className="text-xl font-bold text-white mb-2">MyTravelSite</h2>
          <p className="text-sm mb-4">
            Explore the world with our expertly crafted tours and personalized
            travel experiences.
          </p>
          <div className="flex gap-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebookF className="hover:text-accent" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram className="hover:text-accent" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter className="hover:text-accent" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedinIn className="hover:text-accent" />
            </a>
          </div>
        </div>

        {/* Column 2: Main Menu */}
        <div>
          <h3 className="text-white font-semibold mb-3">Menu</h3>
          <ul className="space-y-2 text-sm">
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
              <Link to="/gallery" className="hover:text-accent">
                Gallery
              </Link>
            </li>

            <li>
              <Link to="/blog" className="hover:text-accent">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/contactus" className="hover:text-white">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-white">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="/contactus" className="hover:text-white">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-3">Newsletter</h3>
          <p className="text-sm mb-3">
            Get travel inspiration and deals straight to your inbox.
          </p>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 rounded bg-gray-800 text-sm text-white focus:outline-none"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-opacity-80 text-white text-sm px-4 py-2 rounded"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 text-gray-400 text-center text-xs py-3 border-t border-gray-700">
        © {new Date().getFullYear()} MyTravelSite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
