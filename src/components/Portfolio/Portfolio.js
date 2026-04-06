import React from 'react';
import PropTypes from 'prop-types';
import styles from './Portfolio.module.css';

/* ===================================================================
   Portfolio Component — Likhesh | 24BCE0463
   Personal digital workspace / portfolio page with hero, skills,
   projects, academics, languages, and contact.
   Now uses theme-aware CSS variables to match other panels.
   =================================================================== */

function Likhesh24BCE0463Portfolio({ onNavigate }) {
  console.log('[Likhesh | 24BCE0463] Portfolio page rendered');

  // Data: Technical skills — Likhesh 24BCE0463
  const likheshSkills_24BCE0463 = {
    'Programming & Backend': ['Python', 'C++', 'Java'],
  };

  // Data: Projects — Likhesh 24BCE0463
  const likheshProjects_24BCE0463 = [
    {
      title: 'PackTrack – VIT Campus Package Tracker',
      desc: 'Engineered a full-featured package tracking system with OTP verification, role-based access, return management, and real-time dashboards.',
      tech: 'React / JavaScript',
    },
  ];

  return (
    <div className={styles.portfolioPage} id="portfolio-likhesh-24BCE0463">
      <div className={styles.container}>
        {/* Back button — Likhesh 24BCE0463 */}
        <button
          className={styles.backBtn}
          id="portfolio-back-likhesh-24BCE0463"
          onClick={() => onNavigate('submit')}
        >
          ← Back to Dashboard
        </button>

        {/* ===== HERO CARD — Likhesh 24BCE0463 ===== */}
        <div className={styles.heroCard} id="portfolio-hero-likhesh-24BCE0463">
          <div className={styles.heroBadge}>
            <span className={styles.heroBadgeIcon}>{'</>'}</span>
            DIGITAL WORKSPACE
          </div>
          <h1 className={styles.heroName}>Likhesh Chinamananagundla</h1>
          <p className={styles.heroTagline}>
            <span className={styles.heroTaglineHighlight}>
              CSE Student @ VIT Vellore
            </span>
            <span className={styles.heroTaglineText}>
              {' '}| AI Enthusiast | Software Developer
            </span>
          </p>
          <p className={styles.heroDescription}>
            Building AI-powered applications and practical software tools that solve real-world problems. I am a Computer Science undergraduate with a strong interest in Artificial Intelligence, Data Science, and scalable software systems.
          </p>
        </div>

        {/* ===== CONNECT CARD — Likhesh 24BCE0463 ===== */}
        <div className={styles.connectCard} id="portfolio-connect-likhesh-24BCE0463">
          <div className={styles.connectIcon}>👤</div>
          <h2 className={styles.connectTitle}>Let's Connect</h2>
          <p className={styles.connectText}>
            Open to exploring new projects, creative ideas, and opportunities.
          </p>
          <div className={styles.connectLinks}>
            <a
              href="https://www.linkedin.com/in/chinamananagundla-likhesh-8607bb39a/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.connectLink} ${styles.connectLinkLinkedin}`}
              id="portfolio-linkedin-likhesh-24BCE0463"
            >
              🔗 LinkedIn
            </a>
            <a
              href="mailto:likhesh.chinamananagundla2024@vitstudent.ac.in"
              className={`${styles.connectLink} ${styles.connectLinkEmail}`}
              id="portfolio-email-likhesh-24BCE0463"
            >
              ✉️ Email
            </a>
          </div>
        </div>

        {/* ===== TECHNICAL ARSENAL — Likhesh 24BCE0463 ===== */}
        <div className={styles.sectionCard} id="portfolio-skills-likhesh-24BCE0463">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>🔧</span>
            <h2 className={styles.sectionTitle}>Technical Arsenal</h2>
          </div>

          {Object.entries(likheshSkills_24BCE0463).map(([category, skills]) => (
            <div className={styles.skillCategory} key={category}>
              <div className={styles.skillCategoryLabel}>{category}</div>
              <div className={styles.skillTags}>
                {skills.map((skill) => (
                  <span className={styles.skillTag} key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ===== FEATURED BUILDS — Likhesh 24BCE0463 ===== */}
        <div className={styles.sectionCard} id="portfolio-projects-likhesh-24BCE0463">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>💻</span>
            <h2 className={styles.sectionTitle}>Featured Builds</h2>
          </div>

          {likheshProjects_24BCE0463.map((project) => (
            <div className={styles.projectCard} key={project.title}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.desc}</p>
              <span className={styles.projectTech}>
                <span className={styles.projectTechIcon}>▸</span> {project.tech}
              </span>
            </div>
          ))}
        </div>



        {/* ===== ACADEMICS & LANGUAGES — Likhesh 24BCE0463 ===== */}
        <div className={styles.sectionCard} id="portfolio-academics-likhesh-24BCE0463">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>🎓</span>
            <h2 className={styles.sectionTitle}>Academics & Languages</h2>
          </div>

          {/* Academics — Likhesh 24BCE0463 */}
          <div className={styles.academicBlock}>
            <div className={styles.academicInstitute}>
              <span className={styles.academicInstIcon}>🏛️</span>
              <span className={styles.academicInstName}>
                Vellore Institute of Technology
              </span>
            </div>
            <div className={styles.academicDegree}>
              B.Tech Computer Science Engineering
            </div>
            <div className={styles.cgpaBadge}>CGPA: 8.78 / 10</div>

            <div className={styles.learningLabel}>CURRENTLY LEARNING</div>
            <div className={styles.learningItem}>
              Data Structures using C++
            </div>
            <div className={styles.learningItem}>
              Machine Learning Pipelines
            </div>
            <div className={styles.learningItem}>
              Backend Systems using Flask
            </div>
          </div>

          {/* Languages — Likhesh 24BCE0463 */}
          <div className={styles.langLabel}>LANGUAGES</div>
          <div className={styles.langTags}>
            <span className={styles.langTag}>English (Fluent)</span>
            <span className={styles.langTag}>French (Intermediate)</span>
            <span className={styles.langTag}>Telugu (Fluent)</span>
            <span className={styles.langTag}>Hindi (Fluent)</span>
          </div>
        </div>


      </div>
    </div>
  );
}

Likhesh24BCE0463Portfolio.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

export default Likhesh24BCE0463Portfolio;
