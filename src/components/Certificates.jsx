export default function Certificates() {
  const certificates = [
    {
      title: 'React Advanced Patterns',
      issuer: 'Udemy',
      date: '2023',
      icon: '📜'
    },
    {
      title: 'Full Stack Web Development',
      issuer: 'Coursera',
      date: '2022',
      icon: '🏆'
    },
    {
      title: 'JavaScript Mastery',
      issuer: 'Frontend Masters',
      date: '2022',
      icon: '⭐'
    },
    {
      title: 'Web Design Fundamentals',
      issuer: 'Google',
      date: '2021',
      icon: '🎓'
    },
    {
      title: 'Node.js Development',
      issuer: 'Pluralsight',
      date: '2021',
      icon: '✨'
    },
    {
      title: 'UI/UX Design Basics',
      issuer: 'Interaction Design Foundation',
      date: '2020',
      icon: '🎨'
    }
  ]

  return (
    <section id="certificates" className="py-20 bg-dark-card">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Certificates
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div 
              key={index} 
              className="bg-dark-bg border border-dark-border rounded-lg p-6 hover:border-primary-500 transition duration-300 hover:shadow-lg hover:shadow-primary-600/20 text-center"
            >
              <div className="text-5xl mb-4">{cert.icon}</div>
              <h3 className="text-xl font-bold text-primary-400 mb-2">{cert.title}</h3>
              <p className="text-gray-400 mb-2">{cert.issuer}</p>
              <p className="text-sm text-gray-500">{cert.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
