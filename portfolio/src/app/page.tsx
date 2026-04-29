'use client';
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

interface SnowflakeStyle {
  width: string;
  height: string;
  left: string;
  animationDuration: string;
  animationDelay: string;
}

const HomePage = () => {
  const [snowflakes, setSnowflakes] = useState<SnowflakeStyle[]>([]);

  useEffect(() => {
    const generateSnowflakes = () => {
      const newSnowflakes = Array.from({ length: 50 }).map(() => ({
        width: `${Math.random() * 3 + 1}px`,
        height: `${Math.random() * 3 + 1}px`,
        left: `${Math.random() * 100}vw`,
        animationDuration: `${Math.random() * 10 + 10}s`,
        animationDelay: `${Math.random() * 10}s`,
      }));
      setSnowflakes(newSnowflakes);
    };
    generateSnowflakes();
  }, []);

  return (
    <main className="bg-winter-white text-winter-dark min-h-screen font-sans">
      <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-winter-blue to-winter-white">
        {/* Snowfall Animation */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none motion-reduce:hidden" aria-hidden="true">
          {snowflakes.map((style, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-snowfall"
              style={style}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10">
          <Hero />
        </div>
      </div>

      <div className="relative z-10 bg-winter-white">
        <Projects />
        <Skills />
        <Contact />
      </div>
    </main>
  );
};

export default HomePage;
