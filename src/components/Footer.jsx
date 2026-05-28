export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-card border-t border-dark-border py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-primary-400 mb-4">Portfolio</h3>
            <p className="text-gray-400">
              Crafting beautiful digital experiences with modern technologies and creative solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-primary-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-primary-400 transition">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-primary-400 transition">About</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-primary-400 transition">Projects</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-bold text-primary-400 mb-4">Connect</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-600 hover:bg-primary-700 transition transform hover:scale-110">
                <span className="text-white">f</span>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-600 hover:bg-primary-700 transition transform hover:scale-110">
                <span className="text-white">t</span>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-600 hover:bg-primary-700 transition transform hover:scale-110">
                <span className="text-white">in</span>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-600 hover:bg-primary-700 transition transform hover:scale-110">
                <span className="text-white">gh</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>&copy; {currentYear} My Portfolio. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary-400 transition">Privacy Policy</a>
              <a href="#" className="hover:text-primary-400 transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
