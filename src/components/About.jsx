export default function About() {
  const about = [
    {



      description: 'Results-driven IT Security professional with 15+ years of experience managing and securing critical IT infrastructure within U.S. federal government environments. Proven expertise in cybersecurity operations, NIST framework compliance, network security, and endpoint protection across zero-trust classified systems (State Department OpenNet and USAID networks). Hands-on experience with enterprise security tools including FireEye (EDR), Netskope (cloud security), AirWatch (MDM), Tenable Nessus (vulnerability scanning), Palo Alto and Cisco firewalls. ISC2 Certified in Cybersecurity with validated knowledge across threat detection, access controls, incident response, encryption, and business continuity. Adept at leading IT teams, enforcing security policies, and coordinating with multi-level stakeholders from local vendors to Washington D.C. headquarters.'
    }
  
  ]

  return (
    <section id="about" className="py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded"></div>
        </div>

        <div className="space-y-8">
          {about.map((exp, index) => (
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
