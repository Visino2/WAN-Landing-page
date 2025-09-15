import React, { useState } from "react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "WAN 2.2 Image generation",
    subtitle:
      "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    img: "/wan.webp",
    cta: "Try WAN 2.2",
  },
  {
    title: "FLUX.1 Krea",
    subtitle: "We’re making the weights to our FLUX.1 Krea model open-source.",
    img: "/WAN.jpg",
    cta: "Explore FLUX.1",
  },
];

export default function Landing() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="mt-6 relative">
      <div className="flex gap-6 items-stretch">
      
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex-1 rounded-xl overflow-hidden relative shadow-lg h-64"
        >
          <img
            src={cards[0].img}
            alt={cards[0].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 mt-12">
            <div className="text-white w-full flex justify-between items-end">
              <div>
                <h3 className="text-2xl font-bold">{cards[0].title}</h3>
                <p className="mt-2 text-sm max-w-xs">{cards[0].subtitle}</p>
              </div>
              <button className="bg-white text-black px-5 py-2 rounded-full text-sm ">
                {cards[0].cta}
              </button>
            </div>
          </div>
        </motion.div>

        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex-1 rounded-xl overflow-hidden relative shadow-lg h-64"
        >
          <img
            src={cards[1].img}
            alt={cards[1].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <div className="text-white max-w-md">
              <h3 className="text-2xl font-bold">{cards[1].title}</h3>
              <p className="mt-2 text-sm">{cards[1].subtitle}</p>
            </div>
          </div>
        </motion.div>
      </div>

      
      <div className="flex gap-2 mt-4 justify-start">
        {Array.from({ length: 7 }).map((_, i) => (
          <span
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${
              activeIndex === i ? "bg-black" : "bg-black/40"
            }`}
          ></span>
        ))}
      </div>
    </section>
  );
}
