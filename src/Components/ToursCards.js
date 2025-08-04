import React from "react";

const cards = [
  {
    image: "/img/mountainadventure.jpg",

    title: "Mountain Adventures",
    description: "24 Tours",
  },
  {
    image: "/img/culture.jpg",

    title: "Cultural Heritage",
    description: "16 Tours",
  },
  {
    image: "/img/costal.jpg",

    title: "Coastal Escapes",
    description: "32 Tours",
  },
  {
    image: "/img/wildlife.jpg",

    title: "Wildlife Safari",
    description: "28 Tours",
  },
  {
    image: "/img/urbanexplorer.jpg",

    title: "Urban Explorer",
    description: "24 Tours",
  },
];

const CardsSection = () => {
  return (
    <section className="flex flex-col justify-center max-w-6xl min-h-screen px-4 py-10 mx-auto sm:px-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-normal md:text-4xl">
          Explore by Interest
        </h2>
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
                <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
              <div className="mt-4"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CardsSection;
