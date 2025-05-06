import React, { useEffect, useState } from 'react';
import image1 from "../assets/image1.avif";
import image2 from "../assets/image2.avif";
import image3 from "../assets/image3.avif";

const slides = [
  {
    id: 1,
    image: image1,
    caption: "Introducing Our New App!",
  },
  {
    id: 2,
    image: image2,
    caption: "Get 50% Off - Limited Time!",
  },
  {
    id: 3,
    image: image3,
    caption: "New Features Released!",
  },
];

const AppSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full rounded-xl border overflow-hidden">
      <div className="relative">
        {slides.map((slide, index) => (
          <div
          key={slide.id}
          className={`w-full object-cover transition-opacity duration-700 ease-in-out ${
            index === current ? 'opacity-100 block' : 'opacity-0 hidden'
          }`}
        >        
            <img
              src={slide.image}
              alt={slide.caption}
              className="w-full h-[565px] object-cover"
            />
            <div className="absolute bottom-5 left-5 bg-black bg-opacity-60 text-white font-semibold text-xl px-4 py-2 rounded">
              {slide.caption}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppSlider;
