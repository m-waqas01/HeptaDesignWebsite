import React from "react";
import { Link } from "react-router-dom";

const Blog = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative min-h-screen font-sans">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/img/cave.jpg')" }}
        ></div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-24 md:py-36 bg-black/40">
          <h1 className="text-4xl md:text-6xl text-white font-extrabold drop-shadow-lg mb-6 tracking-wide leading-tight">
            Blog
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
              <li className="text-white font-semibold">Blog</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Blog Body */}
      <div className="flex flex-col bg-white">
        {/* Title Section */}
        <div className="bg-gray-100 py-8 px-4">
          <div className="max-w-screen-xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              TravelTime
            </h1>
            <p className="text-gray-600">Published on August 1, 2025</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="py-8 px-4">
          <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row gap-8">
            {/* Left/Main Column */}
            <div className="w-full lg:w-2/3 relative">
              <img
                src="/img/b.png"
                alt="Blog Featured"
                className="w-full h-auto object-cover rounded shadow-md"
              />

              <div className="p-6 mt-6 bg-black/80 rounded text-white">
                <span className="font-medium bg-accent rounded-full px-2 py-1 text-sm inline-block">
                  Politics
                </span>
                <h3 className="mt-2 font-semibold text-2xl">
                  Optimizing Strategic Initiatives Through Cross-Functional
                  Collaboration
                </h3>
                <p className="mt-3 text-lg">
                  Maximizing ROI Through Strategic Resource Allocation
                </p>
                <div className="text-base mt-4 text-gray-300">
                  <span className="text-accent">Michael Davidson</span>
                </div>
              </div>

              {/* Featured Blog Cards */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                {[1, 2].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded shadow-md overflow-hidden hover:scale-105 transition"
                  >
                    <img
                      src={`/img/bc${i + 1}.png`}
                      alt={`Blog Card ${i + 1}`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4 text-left">
                      <span className="font-medium text-white bg-accent rounded-full px-2 py-1 text-sm inline-block">
                        {i === 0 ? "Politics" : "Business"}
                      </span>
                      <p className="mt-2 text-xl hover:text-accent transition">
                        {i === 0
                          ? "Implementing Agile Methodologies for Enhanced Business Performance"
                          : "Streamlining Operations Through Digital Transformation Solutions"}
                      </p>
                      <div className="text-base mt-4 text-gray-600">
                        by <span className="text-accent">Michael Davidson</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-1/3 space-y-6">
              {[1, 2, 3, 4, 5].map((n, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 flex gap-4 items-start rounded shadow-sm hover:scale-105 transition"
                >
                  <img
                    src={`/img/b${n}.png`}
                    alt="Thumbnail"
                    className="w-24 h-24 object-cover rounded-md flex-shrink-0"
                  />
                  <div>
                    <span className="text-white font-medium bg-accent rounded-full px-2 py-1 text-sm inline-block">
                      {
                        [
                          "Science",
                          "Travel",
                          "Politics",
                          "Technology",
                          "Finance",
                        ][index]
                      }
                    </span>
                    <p className="mt-3 hover:text-accent text-sm font-medium">
                      Maximizing ROI Through Strategic Resource Allocation
                    </p>
                    <div className="text-xs mt-4 text-gray-600">
                      by <span className="text-accent">Michael Davidson</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
