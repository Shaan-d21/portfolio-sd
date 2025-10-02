import React from 'react';

const Skills = () => {
  const technicalSkills = [
    { name: 'Python', level: 75, color: 'bg-green-500' },
    { name: 'C++', level: 75, color: 'bg-cyan-500' },
    { name: 'Java', level: 70, color: 'bg-red-500' },
    { name: 'HTML/CSS', level: 90, color: 'bg-orange-500' },
    { name: 'JavaScript', level: 85, color: 'bg-yellow-500' },
    { name: 'React.js', level: 75, color: 'bg-blue-500' },
    { name: 'MySQL', level: 75, color: 'bg-purple-500' },
    { name: 'PostgreSQL', level: 75, color: 'bg-sky-500' },
    { name: 'Git', level: 80, color: 'bg-gray-600' }
  ];

  const softSkills = [
    'Team Collaboration',
    'Adaptability',
    'Time Management',
    'Problem Solving',
    'Critical Thinking',
    'Creativity',
    'Accountability'
  ];

  const tools = [
    'VS Code',
    'MongoDB',
    'Docker',
    'AWS',
    'Figma',
    'Canva'
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Technical Skills</h3>
            <div className="space-y-4">
              {technicalSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium">{skill.name}</span>
                    <span className="text-gray-600 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${skill.color} h-2 rounded-full transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Soft Skills</h3>
            <div className="grid grid-cols-2 gap-3">
              {softSkills.map((skill) => (
                <div key={skill} className="bg-blue-50 text-blue-800 px-4 py-3 rounded-lg text-center font-medium text-sm hover:bg-blue-100 transition-colors duration-200">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Tools & Technologies</h3>
            <div className="grid grid-cols-2 gap-3">
              {tools.map((tool) => (
                <div key={tool} className="bg-gray-50 text-gray-800 px-4 py-3 rounded-lg text-center font-medium text-sm hover:bg-gray-100 transition-colors duration-200">
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;