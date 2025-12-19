import { useMemo, useState, useRef } from 'react'
import './AboutPage.css';

import project1 from '../../assets/images/image.png'
import project2 from '../../assets/images/project-2.jpg'
import project3 from '../../assets/images/project-3.jpg'

export default function AboutPage() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0)
  const projectsScrollerRef = useRef(null)
  const handleProjectClick = () => {
    // Auto-slide to next project
    const nextIndex = (activeProjectIndex + 1) % projects.length
    setActiveProjectIndex(nextIndex)
    
    // Scroll to next project
    const scroller = projectsScrollerRef.current
    if (scroller) {
      const cardWidth = 320 // Match CSS width
      const gap = 16 // Match CSS gap
      const scrollLeft = nextIndex * (cardWidth + gap)
      scroller.scrollTo({ left: scrollLeft, behavior: 'smooth' })
    }
  }

  const journey = [
    {
      title: 'lorem ipsum',
      text: 'Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.',
      href: '#',
    },
    {
      title: 'lorem ipsum',
      text: 'Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.',
      href: '#',
    },
    {
      title: 'lorem ipsum',
      text: 'Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.',
      href: '#',
    },
    {
      title: 'lorem ipsum',
      text: 'Eum earum possimus qui sunt possimus aut tempora aliquid ut veritatis architecto et voluptate enim id sint possimus. Aut nobis est fuga officia et nemo nulla et quod quia ex dolor placeat rem repudiandae voluptas.',
      href: '#',
    },
  ]

  const education = [
    {
      school: 'XYZ University',
      degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
      period: '2020 - 2024',
      description: 'Specialized in Backend Development, Database Management & Distributed Systems. Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, Software Engineering, Web Technologies.'
    },
    {
      school: 'XYZ University',
      degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
      period: '2020 - 2024',
      description: 'Specialized in Backend Development, Database Management & Distributed Systems. Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, Software Engineering, Web Technologies.'
    }
  ]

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

  return (
    <>
      <section id="about" className="backend-portfolio-about-page">
        <div className="backend-portfolio-container">
          <div className="backend-portfolio-about-page__grid">
            <div className="backend-portfolio-about-page__left">
              <h2 className="backend-portfolio-about-page__title">
                <span className="backend-portfolio-about-page__titleAccent">aboutMe</span>
                <span className="backend-portfolio-about-page__titleParen">()</span>
              </h2>

              <p className="backend-portfolio-about-page__text">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Integer velit turpis, finibus eu condimentum ut,
                posuere at ipsum. Maecenas vel consequat mauris. Quisque sodales ipsum aliquet aliquam placerat. Proin varius
                condimentum sapien. Mauris quis elit nibh. Morbi ut facilisis nisl. Duis et leo ut odio rhoncus porta a a dui.
                Nullam arcu nibh, bibendum in enim sed, ullamcorper feugiat nunc.
              </p>
            </div>

            <div className="backend-portfolio-about-page__right">
              <div className="backend-portfolio-about-card">
                <div className="backend-portfolio-about-card__content">
                  <div className="backend-portfolio-about-card__heading">Backend Developer</div>
                  <a className="backend-portfolio-about-card__link" href="#projects">Projects</a>
                </div>
                <div className="backend-portfolio-about-card__icon" aria-hidden="true">&lt;/&gt;</div>
              </div>

              <div className="backend-portfolio-about-card">
                <div className="backend-portfolio-about-card__content">
                  <div className="backend-portfolio-about-card__heading">Freelancer</div>
                  <a className="backend-portfolio-about-card__link" href="#contact">Hire me!</a>
                </div>
                <div className="backend-portfolio-about-card__icon" aria-hidden="true">{'{}'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="backend-portfolio-journey">
        <div className="backend-portfolio-container">
          <h2 className="backend-portfolio-journey__title">
            <span className="backend-portfolio-journey__titleAccent">Journey</span>
            <span className="backend-portfolio-journey__titleParen">()</span>
          </h2>

          <div className="backend-portfolio-journey__timeline" aria-label="Journey timeline">
            {journey.map((j, idx) => (
              <div
                key={`${j.title}-${idx}`}
                className={`backend-portfolio-journey__row ${idx % 2 === 0 ? 'backend-portfolio-journey__row--left' : 'backend-portfolio-journey__row--right'}`}
              >
                <div className={`backend-portfolio-journey__side ${idx % 2 === 0 ? '' : 'backend-portfolio-journey__side--empty'}`}>
                  {idx % 2 === 0 ? (
                    <div className="backend-portfolio-journey__card">
                      <div className="backend-portfolio-journey__cardTitle">{j.title}</div>
                      <div className="backend-portfolio-journey__cardText">{j.text}</div>
                      <a className="backend-portfolio-journey__btn" href={j.href}>Go to website</a>
                    </div>
                  ) : null}
                </div>

                <div className="backend-portfolio-journey__mid" aria-hidden="true">
                  <div className="backend-portfolio-journey__dot" />
                </div>

                <div className={`backend-portfolio-journey__side ${idx % 2 === 1 ? '' : 'backend-portfolio-journey__side--empty'}`}>
                  {idx % 2 === 1 ? (
                    <div className="backend-portfolio-journey__card">
                      <div className="backend-portfolio-journey__cardTitle">{j.title}</div>
                      <div className="backend-portfolio-journey__cardText">{j.text}</div>
                      <a className="backend-portfolio-journey__btn" href={j.href}>Go to website</a>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="backend-portfolio-education">
        <div className="backend-portfolio-container">
          <h2 className="backend-portfolio-education__title">
            <span className="backend-portfolio-education__titleAccent">Education</span>
            <span className="backend-portfolio-education__titleParen">()</span>
          </h2>
          
          <div className="backend-portfolio-education__timeline">
            {education.map((edu, idx) => (
              <div key={`${edu.school}-${idx}`} className="backend-portfolio-education__item">
                <div className="backend-portfolio-education__content">
                  <h3 className="backend-portfolio-education__degree">{edu.degree}</h3>
                  <p className="backend-portfolio-education__school">{edu.school}, {edu.period}</p>
                  <ul className="backend-portfolio-education__description-list">
                    <li>Specialized in Backend Development, Database Management & Distributed Systems</li>
                    <li>Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, Software Engineering, Web Technologies</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="backend-portfolio-projects">
        <div className="backend-portfolio-container">
          <h2 className="backend-portfolio-section-title backend-portfolio-projects__title">projects<span className="backend-portfolio-journey__titleParen">()</span></h2>
          <div className="backend-portfolio-projects__scroller" ref={projectsScrollerRef} aria-label="Projects">
            {projects.map((p, index) => (
              <div
                key={p.title}
                className={`backend-portfolio-projectCard ${index === activeProjectIndex ? 'backend-portfolio-projectCard--active' : ''}`}
                onClick={handleProjectClick}
              >
                <div className="backend-portfolio-projectCard__thumb">
                  <img src={p.img} alt={p.title} />
                  <div className="backend-portfolio-projectCard__overlay">
                    <div className="backend-portfolio-projectCard__name">{p.title}</div>
                    <div className="backend-portfolio-projectCard__hint" aria-hidden="true">↺</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
 }
