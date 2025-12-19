import './Footer.css';

export default function Footer() {
  return (
    <footer className="backend-portfolio-footer">
      <div className="backend-portfolio-container backend-portfolio-footer__inner">
        <div>
          <div className="backend-portfolio-footer__title">Footer</div>
          <div className="backend-portfolio-footer__text">john.doe@example.com</div>
        </div>
        <div className="backend-portfolio-footer__meta"> {new Date().getFullYear()} John Doe</div>
      </div>
    </footer>
  );
}
