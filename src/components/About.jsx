import React from 'react';
import { User, Heart, Code, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl p-8 text-white">
              <User size={48} className="mb-4" />
              <h3 className="text-2xl font-bold mb-4">Background</h3>
              <p className="text-lg leading-relaxed">
                I'm a recent Computer Science Engineering graduate from SIRT Bhopal, 
                batch 2021-25. Throughout my academic journey, I've maintained a strong 
                focus on software development, algorithms, and modern web technologies. 
                I'm passionate about solving real-world problems through innovative 
                technical solutions.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-blue-500">
              <div className="flex items-center mb-3">
                <Code className="text-blue-600 mr-3" size={24} />
                <h3 className="text-xl font-semibold text-gray-800">Career Aspirations</h3>
              </div>
              <p className="text-gray-700">
                To become a skilled full-stack developer and contribute to meaningful 
                projects that make a positive impact on society. I'm eager to learn 
                from experienced professionals and grow in a collaborative environment.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-green-500">
              <div className="flex items-center mb-3">
                <BookOpen className="text-green-600 mr-3" size={24} />
                <h3 className="text-xl font-semibold text-gray-800">Learning Philosophy</h3>
              </div>
              <p className="text-gray-700">
                I believe in continuous learning and staying updated with the latest 
                technologies. I enjoy tackling challenging problems and am always 
                looking for opportunities to expand my skillset.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-purple-500">
              <div className="flex items-center mb-3">
                <Heart className="text-purple-600 mr-3" size={24} />
                <h3 className="text-xl font-semibold text-gray-800">Interests & Hobbies</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {['Music', 'Drawing', 'Movies'].map((interest) => (
                  <span key={interest} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;