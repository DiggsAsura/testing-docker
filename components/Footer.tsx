
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-akari-glacier">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-akari-teal/60">
        <p>&copy; {currentYear} Akari. All rights reserved.</p>
      </div>
    </footer>
  );
};
