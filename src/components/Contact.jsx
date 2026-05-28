import { useState } from 'react'
import InputField from './InputField'
import TextAreaField from './TextAreaField'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const serviceid = "service_d7hvmbu"
    const templateid = "template_ok0dk7i"
    const publickey ="BRuRFn8dxCwCy_goq"

    mailjs.send(
      serviceid,
      templateid,
      {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message
      },
      publickey
    )

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert('Please fill in all fields')
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address')
      return
    }

    console.log('Form submitted:', formData)
    
    // Reset form and show success message
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      message: ''
    })

    // Reset success message after 5 seconds
    setTimeout(() => {
      setSubmitted(false)
    }, 5000)
  }

  return (
    <section id="contact" className="py-20 bg-dark-card">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded"></div>
          <p className="text-gray-300 mt-6 text-lg">Have a question or want to collaborate? I&apos;d love to hear from you!</p>
        </div>

        <div className="bg-dark-bg border border-dark-border rounded-lg p-8 hover:border-primary-500 transition duration-300 hover:shadow-lg hover:shadow-primary-600/20">
          {submitted && (
            <div className="mb-6 p-4 bg-green-500 bg-opacity-20 border border-green-500 text-green-400 rounded-lg">
              ✓ Thank you! Your message has been sent successfully.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <InputField
              label="Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            <InputField
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
            />

            <TextAreaField
              label="Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows={6}
            />

            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition duration-300 transform hover:scale-105"
            >
              Send Message
            </button>
          </form>

          <div className="mt-12 grid md:grid-cols-3 gap-6 border-t border-dark-border pt-8">
            <div className="text-center">
              <div className="text-3xl mb-2">📧</div>
              <h3 className="text-primary-400 font-semibold mb-1">Email</h3>
              <p className="text-gray-400">your.email@example.com</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📱</div>
              <h3 className="text-primary-400 font-semibold mb-1">Phone</h3>
              <p className="text-gray-400">+1 (555) 123-4567</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📍</div>
              <h3 className="text-primary-400 font-semibold mb-1">Location</h3>
              <p className="text-gray-400">City, Country</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
