import React from 'react';
import { ChevronDown, Download, Mail } from 'lucide-react';
import profilePic from '../assets/SD-profile.png';

const Hero = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Profile Image Placeholder */}
          <div className="mb-8">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-2xl flex items-center justify-center text-white text-6xl font-bold">
              <img src={profilePic} alt="" />
            </div>
          </div>

          {/* Introduction */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Shaan Dewang
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-600 mb-4">
            B.Tech in Computer Science Engineering
          </h2>
          <p className="text-xl md:text-2xl text-blue-600 font-semibold mb-8">
            Aspiring Software Developer
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
            Passionate about creating innovative solutions through code. 
            Fresh engineering graduate with strong fundamentals in software development, 
            eager to contribute to cutting-edge projects and grow in the tech industry.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <button
              onClick={() => scrollToSection('#resume')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Download size={20} />
              View Resume
            </button>
            <button
              onClick={() => scrollToSection('#contact')}
              className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Mail size={20} />
              Contact Me
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <button
              onClick={() => scrollToSection('#about')}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-300"
            >
              <ChevronDown size={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;