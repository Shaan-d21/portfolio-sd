import React from 'react';
import { Download, Eye } from 'lucide-react';

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "./public/Shaan_Dewang_Resume.pdf"; // path inside public folder
    link.download = "Shaan_Dewang_Resume.pdf"; // file name for the download
    link.click();
    // alert('Resume download functionality would be implemented here');
  };

  const handleView = () => {
    window.open("./public/Shaan_Dewang_Resume.pdf", "_blank");
    // alert('Resume viewing functionality would be implemented here');
  };

  return (
    <section id="resume" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Resume</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Download or view my complete resume with detailed information about my education, 
            experience, skills, and projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Download className="text-white" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">Shaan Dewang - Resume</h3>
              <p className="text-gray-600 text-lg mb-8">
                Computer Science Engineering Graduate | Aspiring Software Developer
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-800 mb-3">What's Included:</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-blue-500 mr-2">✓</span>
                    Complete educational background
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-500 mr-2">✓</span>
                    Internship and project experience
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-500 mr-2">✓</span>
                    Technical skills
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-500 mr-2">✓</span>
                    Achievements
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-800 mb-3">Format Details:</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    PDF format for compatibility
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    ATS-friendly formatting
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Professional design
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Updated regularly
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleView}
                className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Eye size={20} />
                View Resume
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Download size={20} />
                Download PDF
              </button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-500 text-sm">
                Last updated: September 2025 | File size: ~150KB
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;