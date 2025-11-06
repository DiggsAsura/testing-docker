
import React from 'react';
import { Header } from './components/Header';
import { ProjectCard } from './components/ProjectCard';
import { Footer } from './components/Footer';
import { Project } from './types';

const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Gemini-Powered Chatbot for Customer Support',
    author: 'Ada Lovelace',
    description: 'A prototype of a next-gen customer support chatbot using the Gemini API for more natural and helpful conversations.',
    imageUrl: 'https://picsum.photos/seed/project1/600/400',
    tags: ['Gemini API', 'React', 'UX/UI', 'AI'],
    projectUrl: '#',
  },
  {
    id: 2,
    title: 'Real-time Data Visualization with D3',
    author: 'Grace Hopper',
    description: 'An interactive dashboard that visualizes complex datasets in real-time, helping to uncover insights faster.',
    imageUrl: 'https://picsum.photos/seed/project2/600/400',
    tags: ['D3.js', 'Data Science', 'Frontend'],
    projectUrl: '#',
  },
  {
    id: 3,
    title: 'Image Generation with Imagen',
    author: 'Alan Turing',
    description: 'Exploring the creative potential of AI by generating stunning, high-quality images from text prompts.',
    imageUrl: 'https://picsum.photos/seed/project3/600/400',
    tags: ['Imagen', 'Generative AI', 'Creative'],
    projectUrl: '#',
  },
  {
    id: 4,
    title: 'Automated Code Review Assistant',
    author: 'Margaret Hamilton',
    description: 'An AI assistant that integrates with our CI/CD pipeline to provide smart suggestions and catch bugs before they merge.',
    imageUrl: 'https://picsum.photos/seed/project4/600/400',
    tags: ['AI', 'DevOps', 'Python'],
    projectUrl: '#',
  },
  {
    id: 5,
    title: 'Personalized Learning Path Generator',
    author: 'John von Neumann',
    description: 'An application that uses AI to create customized learning paths for employees based on their roles and career goals.',
    imageUrl: 'https://picsum.photos/seed/project5/600/400',
    tags: ['Machine Learning', 'HR Tech', 'React'],
    projectUrl: '#',
  },
  {
    id: 6,
    title: 'AI-Powered Content Summarizer',
    author: 'Tim Berners-Lee',
    description: 'A tool that leverages Gemini to summarize long articles, documents, and reports into concise, easy-to-digest points.',
    imageUrl: 'https://picsum.photos/seed/project6/600/400',
    tags: ['Gemini API', 'NLP', 'Productivity'],
    projectUrl: '#',
  },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-akari-glacier font-sans text-akari-teal flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-akari-teal leading-tight">
            Akari Playground
          </h1>
          <p className="mt-4 text-lg md:text-xl text-akari-teal/80 max-w-3xl mx-auto">
            A space for our team to share cool AI projects, brilliant prototypes, and other creative experiments.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {MOCK_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
