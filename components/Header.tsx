import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-akari-glacier/80 backdrop-blur-sm sticky top-0 z-50 border-b border-akari-mint">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end h-20">
          <div className="flex items-center">
            <a
              href="#"
              className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-base font-medium rounded-md text-white bg-akari-turquoise hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-akari-turquoise transition-colors duration-300"
            >
              Submit a Project
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
