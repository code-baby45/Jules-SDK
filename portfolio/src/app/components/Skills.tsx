import React from 'react';
import { skills } from '../data/mock-data';

const Skills = () => {
  return (
    <div className="p-8">
      <h2 className="text-4xl font-serif text-center mb-8">Skills</h2>
      <div className="flex flex-wrap justify-center">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-winter-blue text-winter-dark m-2 px-4 py-2 rounded-full"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
