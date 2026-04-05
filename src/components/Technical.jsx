import React from 'react'
import '../css/Technical.css'

const Technical = () => {
  return (
    <section id="technical" className="technical-section">
      <h2>Technical Skills</h2>

      <div className="skills-container">
        <div className="skill-category">
          <h3>CMS & Tools</h3>
          <ul>
            <li>Sitecore</li>
            <li>AEM</li>
            <li>Web Content Management</li>
            <li>Web Publishing</li>
          </ul>
        </div>

        <div className="skill-category">
          <h3>Frontend Stack</h3>
          <ul>
            <li>React.js</li>
            <li>JavaScript (ES6+)</li>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>SCSS</li>
            <li>Tailwind CSS</li>
          </ul>
        </div>

        <div className="skill-category">
          <h3>Design Interests</h3>
          <ul>
            <li>Glassmorphism</li>
            <li>UI/UX Design</li>
            <li>Responsive Web Design</li>
            <li>Web Animations</li>
          </ul>
        </div>

     
      </div>
    </section>
  )
}

export default Technical
