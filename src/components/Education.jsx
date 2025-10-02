import React from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      institution: 'SIRT Bhopal',
      duration: '2021 - 2025',
      grade: 'CGPA: 7.75/10',
      location: 'Bhopal (M.P.), India',
      highlights: [
        'Relevant Coursework: Data Structures, Algorithms, Database Systems, Web Development',
        'TCS CodeVita Season 11 | Global Rank: 3009',
        'Scored first position in initial round of internal coding competation',
        'Completed Google Cloud Study Jam: Cloud Computing Fundamentals and earned goodies on successful completion of modules.'
      ]
    },
    {
      degree: 'Higher Secondary Education (12th Grade)',
      institution: 'Kamla Nehru Hr. Sec. School, Bhopal',
      duration: '2020 - 2021',
      grade: '77%',
      location: 'Bhopal (M.P.), India',
      highlights: [
        'Stream: Science (PCM with Computer Science)',
      ]
    },
    {
      degree: 'Secondary Education (10th Grade)',
      institution: 'Kamla Nehru Hr. Sec. School, Bhopal',
      duration: '2018 - 2019',
      grade: '76.5%',
      location: 'Bhopal (M.P.), India',
      highlights: [
        'Actively Participated in academic and cultural activities',
      ]
    }
  ];

  const courses = [
    {
      name: 'Python for Data Analytics',
      issuer: 'Great Learning',
      skills: ['Python', 'Pandas', 'Matplotlib']
    },
    {
      name: 'AWS Essentials',
      issuer: 'ITE Infotech Pvt. Ltd',
      skills: ['Cloud Computing', 'EC2', 'VPC']
    },
    {
      name: 'Modern Web Development',
      issuer: 'Sheryinas Coding School',
      skills: ['HTML', 'CSS', 'JavaScript']
    },
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Education & Courses</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <div className="flex items-center mb-8">
              <GraduationCap className="text-blue-600 mr-3" size={32} />
              <h3 className="text-3xl font-bold text-gray-800">Education</h3>
            </div>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 border-l-4 border-blue-500">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">{edu.degree}</h4>
                  <div className="text-blue-600 font-semibold text-lg mb-2">{edu.institution}</div>
                  <div className="flex flex-col md:flex-row md:justify-between text-gray-600 mb-3">
                    <span>{edu.duration}</span>
                    <span className="font-semibold">{edu.grade}</span>
                  </div>
                  <div className="text-gray-600 mb-4">{edu.location}</div>
                  <ul className="space-y-1">
                    {edu.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-gray-700 flex items-start">
                        <span className="text-blue-500 mr-2 mt-1">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <div className="flex items-center mb-8">
              <Award className="text-purple-600 mr-3" size={32} />
              <h3 className="text-3xl font-bold text-gray-800">Courses</h3>
            </div>
            
            <div className="space-y-6">
              {courses.map((cert, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                  {/* <div className="flex items-start justify-between mb-3">
                    <BookOpen className="text-purple-600 mt-1" size={20} />
                    <span className="text-sm text-gray-500">{cert.date}</span>
                  </div> */}
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{cert.name}</h4>
                  <p className="text-purple-600 font-semibold mb-3">{cert.issuer}</p>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;