import React from 'react'
import '../css/Topnav.css'

const Topnav = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <header className={`top-nav theme-${theme}`}>
      <nav>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#technical">Technical</a>
          <a href="#work">Work</a>
          <a href="#project">Project</a>
          <a href="#education">Education</a>
          <a href="#language">Language</a>
        </div>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </nav>
    </header>
  )
}

export default Topnav
