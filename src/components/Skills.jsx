export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'Vue.js', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'HTML5/CSS3']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Python', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs']
    },
    {
      category: 'Tools',
      skills: ['Git', 'Docker', 'VS Code', 'Postman', 'Figma', 'Linux']
    },
    {
      category: 'Other',
      skills: ['UI/UX Design', 'Responsive Design', 'SEO', 'Performance Optimization', 'Problem Solving', 'Agile']
    }
  ]

  return (
    <section id="skills" className="py-20 bg-dark-card">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-dark-bg border border-dark-border rounded-lg p-6 hover:border-primary-500 transition duration-300 hover:shadow-lg hover:shadow-primary-600/20">
              <h3 className="text-xl font-bold text-primary-400 mb-4">{category.category}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <li key={i} className="flex items-center text-gray-300">
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
