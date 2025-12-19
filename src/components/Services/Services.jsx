import './Services.css';

import jsIcon from '../../assets/images/js.svg'
import tsIcon from '../../assets/images/ts.svg'
import htmlIcon from '../../assets/images/html.svg'
import cssIcon from '../../assets/images/css.svg'
import reactIcon from '../../assets/images/react-original 1.png'
import reduxIcon from '../../assets/images/redux-original 1.png'
import nodeIcon from '../../assets/images/nodejs-original 1.png'
import nextIcon from '../../assets/images/nextjs-original 1.png'
import linuxIcon from '../../assets/images/linux-original 1.png'
import pythonIcon from '../../assets/images/python-original 1.png'
import rubyIcon from '../../assets/images/ruby-original-wordmark 1.png'
import railsIcon from '../../assets/images/rails-plain-wordmark 1.png'

export default function Services() {
  const skills = [
    { label: 'JavaScript', img: jsIcon },
    { label: 'TypeScript', img: tsIcon },
    { label: 'HTML5', img: htmlIcon },
    { label: 'CSS3', img: cssIcon },
    { label: 'React', img: reactIcon },
    { label: 'Redux', img: reduxIcon },
    { label: 'Node.js', img: nodeIcon },
    { label: 'Next.js', img: nextIcon },
    { label: 'Linux', img: linuxIcon },
    { label: 'Python', img: pythonIcon },
    { label: 'Ruby', img: rubyIcon },
    { label: 'Rails', img: railsIcon },
  ]

  return (
    <section id="skills" className="backend-portfolio-skills">
      <div className="backend-portfolio-container">
        <h2 className="backend-portfolio-section-title backend-portfolio-skills__title">skills()</h2>
        <div className="backend-portfolio-skills__panel">
          <div className="backend-portfolio-skills__grid">
            {skills.map((s) => (
              <div key={s.label} className="backend-portfolio-skills__item" title={s.label}>
                <img className="backend-portfolio-skills__icon" src={s.img} alt={s.label} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
