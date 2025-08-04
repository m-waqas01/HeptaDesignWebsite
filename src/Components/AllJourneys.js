import React from "react";
import { CiClock2 } from "react-icons/ci";
import { AiOutlineUsergroupAdd } from "react-icons/ai";
import { IoMdStar } from "react-icons/io";

const cards = [
  {
    image: "/img/tourcard1.jpg",
    tag: "Reliable Schemas",
    title: "Norwegian Fjords Explorer",
    description:
      "Cruise through dramatic fjords and witness cascading waterfalls in one of nature's most spectacular theaters.",
    days: "8 Days",
    tourtype: "Small Group",
    rating: "4.8",
    payment: "$1899",
  },
  {
    image: "/img/tourcard2.jpg",
    tag: "Client-based Adoption",
    title: "Moroccan Odyssey",
    description:
      "Journey through ancient medinas, vast deserts, and vibrant markets in this sensory-rich adventure.",
    days: "10 Days",
    tourtype: "Private Option",
    rating: "4.7",
    payment: "$1299",
  },
  {
    image: "/img/tourcard3.jpg",
    tag: "Intellectual Capital",
    title: "Patagonia Wilderness",
    description:
      "Trek through pristine landscapes where glaciers meet granite peaks in Earth's most remote wilderness.",
    days: "14 Days",
    tourtype: "Adventure Level",
    rating: "4.9",
    payment: "$1799",
  },
  {
    image: "/img/tourcard4.jpg",
    tag: "Creative Designs",
    title: "Japanese Gardens & Temples",
    description:
      "Experience the harmony of ancient traditions and modern elegance in Japan's most sacred spaces.",
    days: "11 Days",
    tourtype: "Culture Focus",
    rating: "4.8",
    payment: "$2199",
  },
  {
    image: "/img/tourcard5.jpg",
    tag: "Strategic Planning",
    title: "Scottish Highlands & Castles",
    description:
      "Discover mist-shrouded lochs, ancient castles, and Highland culture in Scotland's most dramatic region.",
    days: "7 Days",
    tourtype: "History & Nature",
    rating: "4.6",
    payment: "$1599",
  },
  {
    image: "/img/tourcard6.jpg",
    tag: "Growth Mindset",
    title: "Costa Rica Wildlife Immersion",
    description:
      "Encounter diverse ecosystems from cloud forests to tropical beaches in this biodiversity hotspot.",
    days: "9 Days",
    tourtype: "Eco Tourism",
    rating: "4.7",
    payment: "$1499",
  },
];

const CardsSection = () => {
  return (
    <section className="flex flex-col justify-center max-w-6xl min-h-screen px-4 py-10 mx-auto sm:px-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-normal md:text-4xl">All journeys</h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col bg-white border border-gray-300 shadow-sm transform transition duration-500 hover:scale-105"
          >
            <img
              src={card.image}
              alt={card.title}
              className="object-cover object-center w-full h-48"
            />
            <div className="flex flex-grow flex-col justify-between p-6">
              <div>
                <span className="inline-block mb-2 text-xs font-semibold text-blue-600 uppercase">
                  {card.tag}
                </span>
                <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
              <div className="flex mt-4 text-gray-600 space-x-4">
                <span className="flex gap-2">
                  <CiClock2 className="text-accent mt-1" />
                  {card.days}
                </span>
                <span className="flex gap-2">
                  <AiOutlineUsergroupAdd className="text-accent mt-1" />
                  {card.tourtype}
                </span>
                <span className="flex gap-2">
                  <IoMdStar className="text-accent mt-1" />
                  {card.rating}
                </span>
              </div>
              <div className="flex gap-4 mt-4 text-left">
                <span className="text-accent text-2xl ">{card.payment}</span>
                <p className="text-gray-600">per person</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CardsSection;
