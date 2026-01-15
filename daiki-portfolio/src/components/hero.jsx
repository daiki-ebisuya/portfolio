import '../styles/hero.css'
import StarBackground from './StarBackground'


export default function Hero() {
  return (
    <section className="hero">
      <StarBackground />

        <nav className="hero-nav">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#resume">Resume</a>
       </nav>
      <div className="hero-inner">
        <h1 className="hero-title">
          Hello, 
        </h1>
        <h2 className='hero-title'>I'm <span>Daiki</span></h2>

        <p className="hero-subtitle">
          FROM 🇯🇵<br/>
          <br/>
          2023 Apr - 2025 Jul, Sales Representative at Machinery and Tools Company in Tokyo<br/>
          <br/>
          2026 Jan, Graduate Tamwood International College Web-Development Student
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-secondary">Contact</a>
        </div>
      </div>
    </section>
  )
}

