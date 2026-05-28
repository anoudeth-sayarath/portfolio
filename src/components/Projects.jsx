export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React frontend and Node.js backend. Features include user authentication, product filtering, and payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates. Built with React and Firebase for seamless user experience.',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
      link: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather application that displays current weather and forecasts. Integrated with OpenWeather API.',
      technologies: ['React', 'API Integration', 'Chart.js'],
      link: '#'
    },
    {
      title: 'Social Media Feed',
      description: 'A social platform with user profiles, posts, and messaging features. Built with Vue.js and modern web technologies.',
      technologies: ['Vue.js', 'Express.js', 'PostgreSQL'],
      link: '#'
    },
    {
      title: 'Blog Platform',
      description: 'A blogging platform with markdown support, categories, and search functionality. SEO optimized and mobile responsive.',
      technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
      link: '#'
    },
    {
      title: 'Portfolio Generator',
      description: 'An automated portfolio generator tool that creates beautiful portfolios from minimal input. Customizable themes and layouts.',
      technologies: ['React', 'Node.js', 'Template Engine'],
      link: '#'
    }
  ]

  return (
    <section id="projects" className="py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-dark-card border border-dark-border rounded-lg overflow-hidden hover:border-primary-500 transition duration-300 hover:shadow-lg hover:shadow-primary-600/20 group"
            >
              <div className="h-48 bg-gradient-to-br from-primary-600 to-primary-900 group-hover:from-primary-500 group-hover:to-primary-800 transition duration-300"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary-400 mb-2">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-primary-600 bg-opacity-20 text-primary-300 text-xs rounded-full border border-primary-500">
                      {tech}
                    </span>
                  ))}
                </div>
                <a 
                  href={project.link}
                  className="inline-block px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded transition duration-300"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
