
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ArrowRightIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
);


export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col group transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2">
      <div className="relative">
        <img className="h-56 w-full object-cover" src={project.imageUrl} alt={project.title} />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-colors duration-300"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <p className="text-sm font-medium text-akari-turquoise">{project.author}</p>
        <h3 className="mt-2 text-xl font-semibold text-akari-teal">{project.title}</h3>
        <p className="mt-3 text-base text-akari-teal/70 flex-grow">{project.description}</p>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-akari-mint text-akari-teal"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
       <div className="p-6 bg-gray-50/50 mt-auto">
          <a href={project.projectUrl} className="font-semibold text-akari-turquoise group-hover:text-akari-teal transition-colors duration-300 flex items-center gap-2">
            View Project
            <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"/>
          </a>
        </div>
    </div>
  );
};
