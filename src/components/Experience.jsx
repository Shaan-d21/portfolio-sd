import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'DevOps Intern',
      company: 'Promact Infotech',
      duration: 'Feb 2025 - April 2025',
      location: 'Vadodara, Gujarat',
      responsibilities: [
        'Designed and implemented robust end-to-end CI/CD pipelines utilizing GitHub Actions, enhancing deployment efficiency by 40% and reducing integration issues by 30%. ',
        'Containerized FastAPI backend, React frontend, and PostgreSQL database using Docker & Docker Compose for consistent development and production parity. ',
        'Deployed application to on-prem Linux servers via SSH-based workflows; configured NGINX for reverse proxy and SSL termination.',
        'Collaborated with cross-functional frontend and backend teams to align infrastructure needs, ensuring smooth integration and quick issue resolution.',
        'Ensured secure storage of secrets via environment variables and encryption strategies.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Experience</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My internship experiences and professional journey in software development
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-blue-500">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{exp.title}</h3>
                  <p className="text-xl text-blue-600 font-semibold">{exp.company}</p>
                </div>
                <div className="flex flex-col md:items-end mt-2 md:mt-0">
                  <div className="flex items-center text-gray-600 mb-1">
                    <Calendar size={16} className="mr-2" />
                    {exp.duration}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Briefcase size={16} className="mr-2" />
                    {exp.location}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Key Responsibilities:</h4>
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start">
                      <span className="text-blue-500 mr-3 mt-1">•</span>
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action for New Opportunities */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Looking for New Opportunities</h3>
            <p className="text-lg mb-6">
              I'm actively seeking full-time software development positions where I can contribute 
              my skills and continue growing as a professional.
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;