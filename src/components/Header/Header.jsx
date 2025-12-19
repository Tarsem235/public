import './Header.css';
import Navbar from '../Navbar/Navbar.jsx'

export default function Header() {
  return (
    <header className="backend-portfolio-header">
      <div className="backend-portfolio-header__inner backend-portfolio-container">
        <h1 className="backend-portfolio-header__brand">JOHNDOE</h1>
        <Navbar />
      </div>
    </header>
  );
}
