
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 md:px-8 py-4">
        <h1 className="text-2xl font-bold text-sky-700 tracking-tight">HEIC to PNG Converter</h1>
        <p className="text-slate-500 mt-1">
          Convert multiple HEIC/HEIF files to PNG format right in your browser. Fast, secure, and easy.
        </p>
      </div>
    </header>
  );
};

export default Header;
