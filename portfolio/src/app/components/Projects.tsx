import React from 'react';
import Image from 'next/image';
import { projects } from '../data/mock-data';

const Projects = () => {
  return (
    <div className="p-8">
      <h2 className="text-4xl font-serif text-center mb-8">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border border-winter-blue p-4 rounded-lg transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-2xl"
          >
            <Image
              src={project.image}
              alt={project.title}
              width={500}
              height={300}
              className="rounded-lg mb-4"
            />
            <h3 className="text-2xl font-serif mb-2">{project.title}</h3>
            <p className="mb-4">{project.description}</p>
            <a
              href={project.url}
              className="text-winter-blue hover:underline focus-visible:ring-2 focus-visible:ring-winter-dark focus-visible:outline-none rounded"
              aria-label={`View project: ${project.title}`}
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
