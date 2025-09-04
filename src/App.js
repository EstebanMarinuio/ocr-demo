import React, { useState } from 'react';
import Header from './components/Header';
import DocumentUpload from './components/DocumentUpload';
import ProcessedData from './components/ProcessedData';
import { processDocument } from './utils/mockOCR';
import './App.css';

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedData, setProcessedData] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileProcessed = async (file) => {
    setIsProcessing(true);
    setUploadedFile(file);
    
    try {
      const data = await processDocument(file);
      setProcessedData(data);
    } catch (error) {
      console.error('Error processing document:', error);
      alert('Error processing document. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setProcessedData(null);
    setUploadedFile(null);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <DocumentUpload 
        onFileProcessed={handleFileProcessed}
        isProcessing={isProcessing}
      />
      
      {processedData && (
        <div>
          <ProcessedData data={processedData} />
          
          {/* Reset Button Section */}
          <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Process Another Document
                </h3>
                <p className="text-gray-600 mb-6">
                  Upload a new document to extract data from different sources
                </p>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-navy-600 hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500 transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Upload New Document
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Footer */}
      <footer className="bg-navy-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-navy-200">
            Document Intelligence Dashboard - Proof of Concept
          </p>
          <p className="text-sm text-navy-300 mt-2">
            Powered by OCR Technology • Built with React & Tailwind CSS
          </p>
          <div className="mt-4 pt-4 border-t border-navy-700">
            <p className="text-sm text-navy-300">
              Developed by <span className="text-white font-medium">Esteban Marin</span> for <span className="text-white font-medium">Tary Analytics</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
