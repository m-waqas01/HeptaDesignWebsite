import React from "react";
import { IoLocationOutline, IoArrowForwardOutline } from "react-icons/io5";
import DestinationsCards from "./DestinationsCards";

const TravelDestinations = () => {
  return (
    <div className="w-full">
      {/* Top Heading Section */}
      <div className="relative z-10 mt-20 px-4 text-center md:text-left md:px-20">
        <h2 className="text-3xl md:text-5xl font-semibold text-gray-800">
          Discover Amazing Travel Destinations
        </h2>
        <p className="mt-4 max-w-3xl mx-auto md:mx-0 text-base md:text-lg text-gray-600">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      {/* Background Image with Overlay and Text */}
      <div className="relative min-h-screen w-full mt-16">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/img/paris.jpg')" }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black/90"></div>

        {/* Text Overlay */}
        <div className="relative z-10 flex flex-col justify-center h-full px-4 md:px-20 py-24">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Paris, France
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-4 max-w-xl">
            City of lights and romance with iconic landmarks and world-class
            museums
          </p>
          <p className="flex items-center gap-2 text-gray-200 text-base mb-6">
            <IoLocationOutline /> 15 Tours
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 text-white font-semibold text-base hover:text-accent transition duration-300"
          >
            Explore More
            <IoArrowForwardOutline />
          </a>
        </div>
      </div>

      {/* Destination Cards Section */}
      <section className="relative z-10 bg-white px-4 md:px-20 py-20">
        <DestinationsCards />
      </section>
    </div>
  );
};

export default TravelDestinations;
