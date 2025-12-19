import { useMemo, useRef } from 'react';
import './HomePage.css';

import Lukita from '../../assets/images/Lukita.png'
import project1 from '../../assets/images/image.png'
import project2 from '../../assets/images/project-2.jpg'
import project3 from '../../assets/images/project-3.jpg'
import AboutPage from '../AboutPage/AboutPage.jsx'
export default function HomePage() {
  const projectsScrollerRef = useRef(null)

  const projects = useMemo(() => {
    const images = [project1, project2, project3]
    const base = Array.from({ length: 8 }, (_, idx) => ({
      title: `Project ${idx + 1}`,
      img: images[idx % images.length],
    }))

    for (let i = base.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      const tmp = base[i]
      base[i] = base[j]
      base[j] = tmp
    }
    return base
  }, [])

  const handleProjectClick = () => {
    const el = projectsScrollerRef.current
    if (!el) return

    const firstCard = el.querySelector('.backend-portfolio-projectCard')
    const step = firstCard ? firstCard.getBoundingClientRect().width + 12 : 320
    el.scrollBy({ left: step, behavior: 'smooth' })
  }

  return (
    <>
      <section id="home" className="backend-portfolio-hero">
        <div className="backend-portfolio-container backend-portfolio-hero__inner">
            <div className="backend-portfolio-hero__left">
              <div className="backend-portfolio-hero__hello">Hello, I am</div>
              <div className="backend-portfolio-hero__name">
                <div className="backend-portfolio-hero__code">&lt;</div>
                <div className="backend-portfolio-hero__nameText">
                  <div className="backend-portfolio-hero__nameLine">
                    <div className="backend-portfolio-hero__firstName">John</div>
                    <div className="backend-portfolio-hero__code backend-portfolio-hero__code--close">/&gt;</div>
                  </div>
                  <div className="backend-portfolio-hero__lastName">Doe</div>
                </div>
              </div>
              <div className="backend-portfolio-hero__role">Backend Developer</div>

              <div className="backend-portfolio-hero__stats">
                <div className="backend-portfolio-stat">
                  <div className="backend-portfolio-stat__num">5</div>
                  <div className="backend-portfolio-stat__label">YEARS OF<br />EXPERIENCE</div>
                </div>
                <div className="backend-portfolio-stat">
                  <div className="backend-portfolio-stat__num">13</div>
                  <div className="backend-portfolio-stat__label">PROJECTS COMPLETED<br />AROUND THE WORLD</div>
                </div>
              </div>
            </div>

            <div className="backend-portfolio-hero__right">
              <div className="backend-portfolio-avatar">
                <img className="backend-portfolio-avatar__img" src={Lukita} alt="Avatar" />
              </div>

              </div>
          </div>
        </section>
    </>
  );
}
