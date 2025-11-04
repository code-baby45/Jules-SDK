import React from 'react';
import { personalData } from '../data/mock-data';

const Contact = () => {
  return (
    <div className="p-8 text-center">
      <h2 className="text-4xl font-serif mb-8">Contact</h2>
      <p className="mb-4">
        You can reach me at{' '}
        <a href={`mailto:${personalData.email}`} className="text-winter-blue hover:underline">
          {personalData.email}
        </a>
      </p>
      <div className="flex justify-center space-x-4">
        <a href={personalData.socials.github} className="text-winter-blue hover:underline">
          GitHub
        </a>
        <a href={personalData.socials.linkedin} className="text-winter-blue hover:underline">
          LinkedIn
        </a>
        <a href={personalData.socials.twitter} className="text-winter-blue hover:underline">
          Twitter
        </a>
      </div>
    </div>
  );
};

export default Contact;
