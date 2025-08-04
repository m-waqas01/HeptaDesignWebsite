import React from "react";
import { Link } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";
import ToursCards from "./ToursCards";
import AllJourneys from "./AllJourneys";

const Tours = () => {
  return (
    <>
      <div className="relative min-h-screen font-sans">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/img/cave.jpg')" }}
        ></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 md:py-36">
          <h1 className="text-4xl md:text-6xl text-white font-extrabold drop-shadow-lg mb-6 tracking-wide leading-tight">
            Tours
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
              <li className="text-white font-semibold">Tours</li>
            </ol>
          </nav>
        </div>
      </div>
      <div className="relative z-10 mt-36 ">
        <h2 className="text-4xl ">Discover Your Next Adventurer</h2>
        <p className="mt-4 text-center max-w-2xl md:ml-56">
          Curated travel experiences that transform journeys into unforgettable
          stories. Filter by your preferences and find the perfect escape.
        </p>
      </div>
      <div className="w-full max-w-4xl mx-auto mt-10 px-4">
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-center gap-4">
          {/* Search Input */}
          <div className="relative w-full md:flex-1">
            <input
              type="text"
              placeholder="Search destinations..."
              className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-blue-600"
            >
              <IoSearchOutline size={20} />
            </button>
          </div>
          {/* Buttons */}
          <div className="flex flex-wrap gap-3">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200">
              All
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-200">
              Beaches
            </button>
            <button className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition duration-200">
              Mountains
            </button>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition duration-200">
              Cities
            </button>
            <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition duration-200">
              Popular
            </button>
          </div>
        </div>
      </div>
      <div className="sm:flex items-center text-left max-w-screen-xl mx-auto">
        <div className="sm:w-1/2 p-10">
          <div className="image object-center text-center">
            <img src="/img/tour1.jpg" alt="About" className="mx-auto" />
          </div>
        </div>
        <div className="sm:w-1/2 p-5">
          <span className="text-accent font-medium bg-accent bg-opacity-20 rounded-full p-2  uppercase">
            Editor's Choice
          </span>
          <h2 className="my-4 font-bold text-3xl sm:text-4xl">
            Mystical Bhutan Journey
          </h2>
          <p className="text-gray-700">
            Discover the last Shangri-La with pristine monasteries, dramatic
            mountain vistas, and ancient traditions preserved in time.
          </p>
          <div className="flex space-x-8">
            <p className="text-gray-700 text-left mt-6 ml-4">12 Days</p>
            <p className="text-gray-700 text-left mt-6 ml-4">Max 8 People</p>
          </div>
          <div className="flex space-x-8 mt-6 ">
            <p className="text-gray-700 text-left mt-6 ml-4">From</p>
            <span className="text-accent text-4xl mt-3">$2499</span>
          </div>
          <div className="flex space-x-8 mt-6 ">
            <button className="text-whi font-semibold text-white hover:bg-orange-700 text-left mt-6 ml-4 bg-accent rounded-sm p-2">
              Explore This Journey
            </button>
            <button className="text-accent hover:underline mt-7 font-semibold">
              View Itnerary
            </button>
          </div>
        </div>
      </div>
      {/* ToursCards Section */}
      <section className="relative z-20 bg-white py-6 px-6 ">
        <ToursCards />
      </section>
      {/* AllJourneys Section */}
      <section className="relative z-20 bg-white py-6 px-6 ">
        <AllJourneys />
      </section>
    </>
  );
};

export default Tours;
