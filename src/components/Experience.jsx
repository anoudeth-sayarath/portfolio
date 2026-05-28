export default function Experience() {
  const experiences = [
    {
      title: 'Senior Developer',
      company: 'Tech Company Inc.',
      period: '2022 - Present',
      description: 'Served as primary Point of Contact for business users, senior management, software developers, and external stakeholders across all IT security and project initiativees.'
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple web applications. Implemented REST APIs and optimized database queries for better performance.'
    },
    {
      title: 'Junior Developer',
      company: 'StartUp Hub',
      period: '2019 - 2020',
      description: 'Started my career by building responsive websites. Gained solid foundation in web development fundamentals.'
    },
    {
      title: 'Intern Developer',
      company: 'Web Design Studio',
      period: '2018 - 2019',
      description: 'Assisted in creating UI components and learning best practices in web development.'
    }
  ]

  return (
    <section id="experience" className="py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-dark-card border border-dark-border rounded-lg p-8 hover:border-primary-500 transition duration-300 hover:shadow-lg hover:shadow-primary-600/20">
              <div className="flex flex-col md:flex-row justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary-400">{exp.title}</h3>
                  <p className="text-primary-300 font-semibold">{exp.company}</p>
                </div>
                <span className="text-gray-400 mt-2 md:mt-0">{exp.period}</span>
              </div>
              <p className="text-gray-300 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
