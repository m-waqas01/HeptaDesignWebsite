import React from "react";
import { IoLocationOutline } from "react-icons/io5";

const destinations = [
  {
    title: "Paris, France",
    description:
      "City of lights and romance with iconic landmarks and world-class museums.",
    tours: 15,
    image: "/img/card1.jpg",
  },
  {
    title: "Tokyo, Japan",
    description:
      "Blend of tradition and technology with ancient temples and neon-lit streets.",
    tours: 12,
    image: "/img/card2.jpg",
  },
  {
    title: "New York, USA",
    description:
      "The city that never sleeps, known for its skyline, Broadway, and diverse culture.",
    tours: 18,
    image: "/img/card3.jpg",
  },
  {
    title: "Sydney, Australia",
    description:
      "Famous for its harborfront Opera House and beautiful beaches.",
    tours: 10,
    image: "/img/card4.jpg",
  },
];

const DestinationsCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-4 md:p-8 bg-white">
      {destinations.map((destination, index) => (
        <div
          key={index}
          className="relative w-full h-[300px] sm:h-[350px] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-transform transform hover:scale-105 group"
        >
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${destination.image})` }}
          ></div>

          {/* Overlay content */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4 z-10">
            <h2 className="text-lg md:text-xl font-semibold text-white mb-2">
              {destination.title}
            </h2>
            <p className="text-gray-200 text-sm md:text-base mb-3 line-clamp-3">
              {destination.description}
            </p>
            <p className="flex items-center text-gray-200 text-xs md:text-sm mb-3">
              <IoLocationOutline className="mr-1 text-base" />
              {destination.tours} Tours
            </p>
            <a
              href="/"
              className="text-white text-sm md:text-base hover:text-accent transition duration-300"
            >
              Explore More →
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DestinationsCards;
