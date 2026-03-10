import React from "react";
import { Download } from "lucide-react";
import pdfPath from "./assets/Klyrosys brochure updated(8).pdf"
import './Brochure.css'
export default function Brochure() {
  // For demo purposes - replace with your actual PDF path
  const handleDownload = () => {
    // Create an anchor element and trigger download so it works across browsers
    const link = document.createElement("a");
    link.href = pdfPath;
    // Suggested filename for the downloaded file
    link.download = "Amber Web Solution Brochure.pdf";
    // Add to DOM, click, then remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className="bg-gradient-to-br from-blue-700/50 via-purple-800/50 to-indigo-700/50">
      {/* Fixed left sidebar - visible on md+ screens */}
      <div className="hidden md:block fixed left-0 top-1/2 transform -translate-y-1/2 z-50">
        <button
          onClick={handleDownload}
          className="flex items-center justify-center overflow-hidden group bg-gradient-to-b from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-r-xl py-6 px-1 hover:scale-105"
          aria-label="Download Brochure"
        >
          <div className="flex flex-col items-center justify-center space-y-2">
            <Download className="w-5 h-5 mb-2" />
            <span className="text-xs font-medium uppercase tracking-wider vertical-text whitespace-nowrap">
           Brochure
            </span>
          </div>
        </button>
      </div>

      {/* Mobile floating action button with vertical text */}
      <div className="md:hidden fixed bottom-4 right-2/6 z-50">
      <button
        onClick={handleDownload}
        className="flex items-center justify-center bg-gradient-to-b from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg py-2 px-6 hover:scale-105"
        aria-label="Download Brochure"
      >
        <div className="flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span className="text-sm font-medium whitespace-nowrap">
            Brochure
          </span>
        </div>
      </button>
    </div>

    </div>
  );
}