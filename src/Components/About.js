import React from "react";
import { Link } from "react-router-dom";

import { FaAward } from "react-icons/fa";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { BsShieldCheck } from "react-icons/bs";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegCalendarCheck } from "react-icons/fa";
import { LuLeaf } from "react-icons/lu";

const About = () => {
  return (
    <div>
      <div className="relative min-h-screen font-sans">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/img/cave.jpg')" }}
        ></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 md:py-36">
          <h1 className="text-4xl md:text-6xl text-white font-extrabold drop-shadow-lg mb-6 tracking-wide leading-tight">
            About Us
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl">
            Explore breathtaking destinations and create unforgettable memories
            with our expertly crafted tours.
          </p>
          <nav className="text-white text-sm md:text-base">
            <ol className="flex space-x-2">
              <li>
                <Link
                  to="/"
                  className="hover:underline text-accent font-medium"
                >
                  Home
                </Link>
              </li>
              <li>/</li>
              <li className="text-white font-semibold">About Us</li>
            </ol>
          </nav>
        </div>
      </div>
      <div className="sm:flex items-center max-w-screen-xl mx-auto">
        <div className="sm:w-1/2 p-5">
          <div className="text-left">
            <span className="text-accent font-medium bg-accent bg-opacity-20 rounded-full p-2  uppercase">
              About us
            </span>
            <h2 className="my-4 font-bold text-3xl sm:text-4xl">
              Creating Unforgettable Travel Experiences{" "}
            </h2>
            <p className="text-gray-700">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam eaque ipsa
              quae ab illo inventore veritatis.
            </p>

            <p>
              At vero eos et accusamus et iusto odio dignissimos ducimus qui
              blanditiis praesentium voluptatum deleniti atque corrupti quos
              dolores.
            </p>
          </div>
        </div>
        <div className="sm:w-1/2 p-10">
          <div className="image object-center text-center">
            <img src="/img/about.jpg" alt="About Us" className="mx-auto" />
          </div>
        </div>
      </div>
      <div className=" min-h-screen p-4">
        <div className="container mx-auto pt-12 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
            <div className="group  rounded-lg  p-8 border border-transparent hover:border-accent hover:shadow-xl  transform transition duration-500 hover:scale-105">
              <FaAward className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Expert Local Guides
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
            <div className="group  rounded-lg  p-8 border border-transparent hover:border-accent hover:shadow-xl transform transition duration-500 hover:scale-105">
              <TfiHeadphoneAlt className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                24/7 Customer Support
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
            <div className="group  rounded-lg  p-8 border border-transparent hover:border-accent hover:shadow-xl transform transition duration-500 hover:scale-105">
              <BsShieldCheck className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Best Price Guarantee
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
            <div className="group  rounded-lg  p-8 border border-transparent hover:border-accent hover:shadow-xl transform transition duration-500 hover:scale-105">
              <IoLocationOutline className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Local Expertise
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
            <div className="group  rounded-lg  p-8 border border-transparent hover:border-accent hover:shadow-xl transform transition duration-500 hover:scale-105">
              <FaRegCalendarCheck className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Flexible Booking
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
            <div className="group  rounded-lg  p-8 border border-transparent hover:border-accent hover:shadow-xl transform transition duration-500 hover:scale-105">
              <LuLeaf className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Sustainable Travel
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
