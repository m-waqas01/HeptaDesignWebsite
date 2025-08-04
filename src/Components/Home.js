import React from "react";
import { GoHeartFill } from "react-icons/go";
import { BsLightningChargeFill } from "react-icons/bs";
import { FaGlobeAmericas } from "react-icons/fa";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen font-sans">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/img/hero1.jpg')" }}
        ></div>
        <div className="absolute inset-0  backdrop-blur-sm"></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 md:py-40 bg-gradient-to-b from-transparent via-black/30 to-black/60">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-6 tracking-wide leading-tight">
            Discover the World with Us
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl">
            Explore breathtaking destinations and create unforgettable memories
            with our expertly crafted tours.
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <a
              href="/"
              className="px-8 py-4 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold rounded-full shadow-lg transform hover:scale-105 transition duration-300 ease-in-out text-lg"
            >
              Get Started
            </a>
            <a
              href="/"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transition duration-300 ease-in-out text-lg"
            >
              Explore More
            </a>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="sm:flex items-center max-w-screen-xl mx-auto my-20">
        <div className="sm:w-1/2 p-10">
          <div className="image object-center text-center">
            <img src="/img/about.jpg" alt="About Us" className="mx-auto" />
          </div>
        </div>
        <div className="sm:w-1/2 p-5">
          <div className="text">
            <span className="text-accent font-medium bg-accent bg-opacity-20 rounded-full p-2 uppercase">
              About us
            </span>
            <h2 className="my-4 font-bold text-3xl sm:text-4xl">
              Creating Unforgettable Travel Experiences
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
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gray-100 min-h-screen p-4">
        <div className="container mx-auto pt-12 pb-20">
          <span className="text-accent font-medium bg-accent bg-opacity-20 rounded-full p-2">
            WHY CHOOSE US
          </span>
          <h1 className="text-4xl font-bold text-gray-800 text-center mb-8 mt-6">
            What Makes Us Different
          </h1>
          <p className="text-gray-700 text-lg text-center mb-12">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris sit
            amet magna id ex hendrerit semper.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-lg shadow-lg p-8 border border-transparent hover:border-accent hover:shadow-xl transition-all duration-300">
              <GoHeartFill className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Personalized Care
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
            <div className="group bg-white rounded-lg shadow-lg p-8 border border-transparent hover:border-accent hover:shadow-xl transition-all duration-300">
              <BsLightningChargeFill className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                Instant Booking
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
            <div className="group bg-white rounded-lg shadow-lg p-8 border border-transparent hover:border-accent hover:shadow-xl transition-all duration-300">
              <FaGlobeAmericas className="mx-auto mb-4 p-4 rounded-full bg-accent/20 text-accent text-4xl transition-all duration-300 group-hover:bg-accent group-hover:text-white size-16" />
              <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
                WorldWide Coverage
              </h2>
              <p className="text-gray-700 text-center">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris
                sit amet magna id ex hendrerit semper.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
