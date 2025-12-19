import './Navbar.css';
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="backend-portfolio-navbar">
      <div className="backend-portfolio-navbar__links">
        <NavLink className={({ isActive }) => `backend-portfolio-navbar__link${isActive ? ' backend-portfolio-navbar__link--active' : ''}`} to="/">Home</NavLink>
        <NavLink className={({ isActive }) => `backend-portfolio-navbar__link${isActive ? ' backend-portfolio-navbar__link--active' : ''}`} to="/about">About</NavLink>
        <NavLink className={({ isActive }) => `backend-portfolio-navbar__link${isActive ? ' backend-portfolio-navbar__link--active' : ''}`} to="/skills">Skills</NavLink>
        <NavLink className={({ isActive }) => `backend-portfolio-navbar__link${isActive ? ' backend-portfolio-navbar__link--active' : ''}`} to="/projects">Projects</NavLink>
      </div>

      <div className="backend-portfolio-navbar__right">
        <a className="backend-portfolio-navbar__social" href="#linkedin" aria-label="LinkedIn">
          <span className="backend-portfolio-navbar__socialIcon" aria-hidden="true">in</span>
          <span className="backend-portfolio-navbar__socialText">Linkedin</span>
        </a>
        <a className="backend-portfolio-navbar__social" href="#github" aria-label="GitHub">
          <span className="backend-portfolio-navbar__socialIcon" aria-hidden="true">GH</span>
          <span className="backend-portfolio-navbar__socialText">Github</span>
        </a>
        <NavLink className="backend-portfolio-navbar__btn" to="/contact">
          <span className="backend-portfolio-navbar__btnIcon" aria-hidden="true">✉</span>
          Contact me
        </NavLink>
      </div>
    </nav>
  );
}
