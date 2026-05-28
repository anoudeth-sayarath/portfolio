# My Portfolio - React + Vite

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS featuring a dark purple theme.

## Features

- ✨ **Responsive Design** - Works perfectly on all devices
- 🎨 **Dark Purple Theme** - Modern and elegant color scheme
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎯 **Smooth Scrolling** - Seamless navigation between sections
- 📱 **Mobile Friendly** - Optimized for mobile devices
- 🎭 **Interactive Components** - Engaging UI elements

## Sections

- **NavBar** - Sticky navigation with smooth scrolling
- **Hero** - Eye-catching landing section
- **About** - Personal information and highlights
- **Skills** - Technical skills organized by category
- **Experience** - Work history and achievements
- **Certificates** - Certifications and credentials
- **Projects** - Portfolio of completed projects
- **Contact** - Contact form with validation
- **Footer** - Social links and quick navigation

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Programming language

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── NavBar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   ├── Certificates.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   ├── InputField.jsx
│   ├── TextAreaField.jsx
│   └── Footer.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

### Update Theme Colors

Edit `tailwind.config.js` to customize the dark purple theme:

```javascript
colors: {
  'primary': {
    // Adjust purple shades
  },
  'dark-bg': '#0f0318', // Background color
  'dark-card': '#1a0b2e', // Card background
  'dark-border': '#3f2c5e', // Border color
}
```

### Update Content

- **NavBar**: Edit navigation links in `components/NavBar.jsx`
- **Hero**: Customize hero section in `components/Hero.jsx`
- **About**: Update personal info in `components/About.jsx`
- **Skills**: Modify skill categories in `components/Skills.jsx`
- **Experience**: Update work history in `components/Experience.jsx`
- **Certificates**: Add your certificates in `components/Certificates.jsx`
- **Projects**: Update portfolio projects in `components/Projects.jsx`
- **Contact**: Customize contact form in `components/Contact.jsx`

## Contact Form

The contact form includes:
- Name input with validation
- Email input with email validation
- Message textarea for longer responses
- Form validation and success message
- Responsive design

The form is separated into reusable components:
- `InputField.jsx` - For text and email inputs
- `TextAreaField.jsx` - For message input

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Author

Your Name

---

Built with ❤️ using React and Vite
