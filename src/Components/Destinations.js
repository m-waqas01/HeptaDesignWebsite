import React from "react";
import TravelDestinations from "./TravelDestinations";
import { Link } from "react-router-dom";

const Destinations = () => {
  return (
    <div className=" relative min-h-screen font-sans">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/img/cave.jpg')" }}
      ></div>
      {/* <div className="absolute inset-0 backdrop-blur-sm"></div> */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 md:py-36 ">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-6 tracking-wide leading-tight">
          Destinations
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl">
          Explore breathtaking destinations and create unforgettable memories
          with our expertly crafted tours.
        </p>
        <nav className="text-white text-sm md:text-base">
          <ol className="flex space-x-2">
            <li>
              <Link
                href="/"
                className="hover:underline text-accent font-medium"
              >
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-white font-semibold">Destinations</li>
          </ol>
        </nav>
      </div>
      {/* TravelDestinations Section */}
      <section className="relative z-20 bg-white py-16 px-6 md:px-20">
        <TravelDestinations />
      </section>
    </div>
  );
};

export default Destinations;
