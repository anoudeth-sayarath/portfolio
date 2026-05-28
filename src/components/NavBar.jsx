import { useState } from 'react'

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-dark-bg bg-opacity-95 backdrop-blur-md border-b border-dark-border shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              Portfolio
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <button
                onClick={() => scrollToSection('home')}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-600 hover:bg-opacity-20 transition duration-300"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-600 hover:bg-opacity-20 transition duration-300"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('skills')}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-600 hover:bg-opacity-20 transition duration-300"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection('experience')}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-600 hover:bg-opacity-20 transition duration-300"
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection('certificates')}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-600 hover:bg-opacity-20 transition duration-300"
              >
                Certificates
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-600 hover:bg-opacity-20 transition duration-300"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-4 py-2 rounded-md text-sm font-medium bg-primary-600 hover:bg-primary-700 transition duration-300"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-primary-600 hover:bg-opacity-20 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-primary-600 hover:bg-opacity-20"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-primary-600 hover:bg-opacity-20"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('skills')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-primary-600 hover:bg-opacity-20"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-primary-600 hover:bg-opacity-20"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection('certificates')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-primary-600 hover:bg-opacity-20"
            >
              Certificates
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-primary-600 hover:bg-opacity-20"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium bg-primary-600 hover:bg-primary-700"
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
