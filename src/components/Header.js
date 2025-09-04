import React from 'react';

const Header = () => {
  return (
    <div className="bg-navy-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
          Document Intelligence Dashboard
        </h1>
        <p className="text-lg sm:text-xl text-navy-200 max-w-4xl mx-auto leading-relaxed">
          This proof-of-concept tool extracts structured information from various types of documents using OCR technology. 
          Supported formats include PDFs, scanned forms, images, and structured templates. Once uploaded, the document 
          is processed in the cloud and relevant data sections are displayed below.
        </p>
      </div>
    </div>
  );
};

export default Header;
