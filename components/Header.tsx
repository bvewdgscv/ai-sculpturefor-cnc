import React from 'react';
import { LogoIcon } from './icons/LogoIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6 border-b border-gray-700/50">
      <div className="flex items-center justify-center gap-4 mb-2">
        <LogoIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
          AI Sculpture Editor
        </h1>
      </div>
      <p className="text-gray-400 max-w-2xl mx-auto">
        Transform your images into stunning digital sculptures. Upload a photo, select materials and styles, and let AI bring your vision to life.
      </p>
    </header>
  );
};

export default Header;
