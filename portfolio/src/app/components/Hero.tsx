import React from 'react';
import { personalData } from '../data/mock-data';

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <h1 className="text-4xl md:text-6xl font-serif mb-4">{personalData.name}</h1>
      <h2 className="text-xl md:text-2xl mb-4">{personalData.title}</h2>
      <p className="max-w-2xl">{personalData.bio}</p>
    </div>
  );
};

export default Hero;
