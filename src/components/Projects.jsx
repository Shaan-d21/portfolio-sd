import React from 'react';
import { ExternalLink, Github, Code } from 'lucide-react';
// import { brewhaven } from '../images/brewhaven.png'

const Projects = () => {
  const projects = [
    {
      title: 'EasyNews: Sentiment Analysis Web Application for Financial News',
      image: 'https://ik.imagekit.io/sjmmxp3rk8/typelink/users/68259c35d1fae27effc2eff6/ec692125-db47-4fe9-b71e-ac51b798a6d4.jpeg?w=1000&q=100',
      description: 'A Flask-based web app that provides real-time sentiment analysis of financial news. Integrates RSS feeds to fetch latest headlines, uses machine learning with Scikit-learn for sentiment analysis, and stores data in SQLite. Features a user-friendly dashboard to visualize sentiment trends and insights in real time.',
      techStack: ['Python', 'Flask', 'SQLite', 'Machine Learning','RSS Feed'],
      github: 'https://github.com/Shaan-d21/News-Sentiment-Analysis-EasyNews',
      demo: '#',
      type: 'Academic Project'
    },
    {
      title: 'Brew Haven - Cafe website',
      image: 'https://github.com/Shaan-d21/Brew-Haven-Modern-React-Cafe-Website/raw/main/images/image.png',
      description: 'A modern, responsive café website built with React.js & Tailwind CSS. Features include menu browsing, order & cart system, mock checkout, authentication, account management, and reusable components. Warm café-style UI with smooth animations & mobile-first design.',
      techStack: ['ReactJs', 'TailwindCSS'],
      github: 'https://github.com/Shaan-d21/Brew-Haven-Modern-React-Cafe-Website',
      demo: 'https://brew-haven-sd.vercel.app/',
      type: 'Personal Project'
    },
    {
      title: 'Explore India',
      image: 'https://github.com/Shaan-d21/Explore-India/blob/main/images/image.png?raw=true',
      description: 'A React.js travel guide to explore India beyond the Taj Mahal. Features home, destinations, and detail pages with filters, search, galleries, and maps. Built with React Router, Tailwind CSS, and mock data. Fully responsive UI with categories like Nature, Adventure, Spiritual, and more for seamless discovery.',
      techStack: ['ReactJs', 'TailwindCSS'],
      github: 'https://github.com/Shaan-d21/Explore-India',
      demo: 'https://explore-india-sd.vercel.app/',
      type: 'Personal Project'
    },
    {
      title: 'TaskPlus-todo-app',
      image: 'https://github.com/Shaan-d21/TaskPlus-todo-app/raw/main/image.png',
      description: 'Task Plus + is a simple and elegant TODO list web app built with React + Vite. It helps users manage tasks efficiently with a clean UI and smooth UX.',
      techStack: ['ReactJs', 'Github Actions'],
      github: 'https://github.com/Shaan-d21/TaskPlus-todo-app',
      demo: 'https://shaan-d21.github.io/TaskPlus-todo-app/',
      type: 'Personal Project'
    },
    {
      title: 'House Price Prediction System',
      image: 'https://ik.imagekit.io/sjmmxp3rk8/typelink/users/68259c35d1fae27effc2eff6/a65f5eb2-3b5a-474d-a342-fabe46d4d647.png?w=1000&q=100',
      description: 'This project aims to predict house prices based on various features using machine learning techniques. By analyzing historical data of house sales along with attributes such as square footage, number of bedrooms and bathrooms, location, etc., the model predicts the price of a house given its features.',
      techStack: ['Python', 'Numpy', 'Pandas', 'scikit-learn', 'matplotlib'],
      github: 'https://github.com/Shaan-d21/House-Price-Prediction',
      demo: '#',
      type: 'Personal Project'
    },
    {
      title: 'Audiophile: Music Webapp',
      image: 'https://ik.imagekit.io/sjmmxp3rk8/typelink/users/68259c35d1fae27effc2eff6/830c44fb-1aae-41c9-96e3-9866ec04da61.png?w=1000&q=100',
      description: 'A simple music player made with HTML, CSS, and JavaScript. This music player will have all the features found in a typical music player. You will be able to add, play, pause and seek songs that have been added.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Shaan-d21/Music-Webapp',
      demo: 'https://shaan-d21.github.io/Music-Webapp/',
      type: 'Personal Project'
    },
    {
      title: 'Weather-App',
      image: 'https://ik.imagekit.io/sjmmxp3rk8/typelink/users/68259c35d1fae27effc2eff6/82ba0fda-38a4-4c03-8a53-4b95b7fc19e0.png?w=1000&q=100',
      description: 'A simple web-based weather application built with Flask and OpenWeatherMap API. Search for weather information by city name Display temperature, feels like temperature, humidity, wind speed, weather description, and weather condition icon Easy to use and quick access to weather information.',
      techStack: ['Python', 'Flask', 'OpenWeatherMap API'],
      github: 'https://github.com/Shaan-d21/Weather-App',
      demo: '#',
      type: 'Personal Project'
    },
    {
      title: 'Quiz-App',
      image: 'https://ik.imagekit.io/sjmmxp3rk8/typelink/users/68259c35d1fae27effc2eff6/e370063c-f3d4-4ec4-9acf-262711f60924.png?',
      description: 'This is a quiz app created using HTML, CSS, and JavaScript. It gives a score to the user at the end of the game, if the score is above a threshold value you declare the player to be a winner, using some gifs corresponding to winning and losing the game.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Shaan-d21/Quiz-App',
      demo: 'https://shaan-d21.github.io/Quiz-App/',
      type: 'Personal Project'
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Projects</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my academic and personal projects demonstrating my technical skills and problem-solving abilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {project.type}
                  </span>
                  <Code className="text-gray-400" size={20} />
                </div>
                
                <div className='my-3 w-full aspect-[16/9]'>
                  <img className="w-full h-full object-cover rounded-lg" src={project.image} alt={project.title} />
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Tech Stack:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    <Github size={16} />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;