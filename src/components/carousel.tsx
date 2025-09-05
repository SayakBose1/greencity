'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

const slides = [
  {
    id: 1,
    title: 'Green City Gardens',
    description: 'Lush, community-managed green spaces in the heart of the city.',
    image: '/green.png',
  },
  {
    id: 2,
    title: 'Solar Smart Homes',
    description: 'Modern homes powered entirely by renewable energy.',
    image: '/solar.png',
  },
  {
    id: 3,
    title: 'Eco Transit Hubs',
    description: 'Seamless mobility solutions with zero emissions.',
    image: '/eco.png',
  },
  {
    id: 4,
    title: 'Urban Farming Zones',
    description: 'Locally grown food right within the city landscape.',
    image: '/urban.png',
  },
  {
    id: 5,
    title: 'Recycled Architecture',
    description: 'Buildings constructed from reused and sustainable materials.',
    image: '/Recycled.png',
  },
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(() => nextSlide(), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[26rem] overflow-hidden rounded-2xl shadow-2xl group">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === current ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover rounded-2xl transition-transform duration-700 ease-in-out"
            priority={index === current}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent rounded-2xl" />
          <div className="absolute bottom-0 w-full p-6 text-white backdrop-blur-sm bg-white/10 rounded-b-2xl">
            <h3 className="text-2xl font-semibold">{slide.title}</h3>
            <p className="text-sm opacity-90 mt-1">{slide.description}</p>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg z-20 transition"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg z-20 transition"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
              current === i ? 'bg-white' : 'bg-white/40'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
