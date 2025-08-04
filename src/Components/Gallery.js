import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useState } from "react";

const images = [
  "/img/tourcard1.jpg",
  "/img/tourcard2.jpg",
  "/img/tourcard3.jpg",
  "/img/tourcard4.jpg",
  "/img/tourcard5.jpg",
];

const Gallery = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Get previous, current, and next image indices
  const prevIndex = (current - 1 + images.length) % images.length;
  const nextIndex = (current + 1) % images.length;

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(interval); // Clear on unmount
  }, [current]);
  return (
    <div className="mb-20">
      <div className="relative min-h-screen font-sans">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/img/cave.jpg')" }}
        ></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 md:py-36">
          <h1 className="text-4xl md:text-6xl text-white font-extrabold drop-shadow-lg mb-6 tracking-wide leading-tight">
            Gallery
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
              <li className="text-white font-semibold">Gallery</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Imageslider */}
      <div className="relative w-full max-w-5xl mx-auto mt-10 flex items-center justify-center">
        <button
          className="absolute left-0 z-10 bg-white p-2 rounded-full shadow"
          onClick={prevSlide}
        >
          ⬅
        </button>

        <div className="flex justify-center items-center gap-4 overflow-hidden w-full ">
          {/* Previous Image */}
          <img
            src={images[prevIndex]}
            alt="prev"
            className="w-1/4 h-64 object-cover transform scale-90 rotate-left transition-all duration-500"
          />

          {/* Current Image */}
          <img
            src={images[current]}
            alt="current"
            className="w-1/3 h-72 object-cover rounded-lg shadow-lg transform scale-100 transition-all duration-500"
          />

          {/* Next Image */}
          <img
            src={images[nextIndex]}
            alt="next"
            className="w-1/4 h-64 object-cover transform scale-90 rotate-right transition-all duration-500"
          />
        </div>

        <button
          className="absolute right-0 z-10 bg-white p-2 rounded-full shadow"
          onClick={nextSlide}
        >
          ➡
        </button>
      </div>
      {/* Imagesection */}
      <div className="flex justify-center items-center gap-4 mt-16 px-4">
        {/* Left Vertical Small Images */}
        <div className="flex flex-col gap-4">
          <img
            src="/img/g1.png"
            alt="Left 1"
            className="w-64 h-64 object-cover rounded-lg shadow"
          />
          <img
            src="/img/g2.png"
            alt="Left 2"
            className="w-64 h-64 object-cover rounded-lg shadow"
          />
          <img
            src="/img/g3.png"
            alt="Left 3"
            className="w-64 h-64 object-cover rounded-lg shadow"
          />
        </div>

        {/* Center Large Images */}
        <div className="">
          <img
            src="/img/m1.png"
            alt="Center 1"
            className="w-[500px] h-96 object-cover rounded-xl shadow-lg"
          />
          <img
            src="/img/m2.png"
            alt="Center 2"
            className="w-[500px] mt-6 h-96 object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Right Vertical Small Images */}
        <div className="flex flex-col gap-4">
          <img
            src="/img/g4.png"
            alt="Right 1"
            className="w-64 h-64 object-cover rounded-lg shadow"
          />
          <img
            src="/img/g5.png"
            alt="Right 2"
            className="w-64 h-64 object-cover rounded-lg shadow"
          />
          <img
            src="/img/g6.png"
            alt="Right 3"
            className="w-64 h-64 object-cover rounded-lg shadow"
          />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
