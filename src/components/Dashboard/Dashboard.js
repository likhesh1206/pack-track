import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { EnrollmentContext } from '../../context/EnrollmentContext';
import styles from './Dashboard.module.css';

/* ===================================================================
   Dashboard Component (Class) — Likhesh | 24BCE0463
   Shows enrolled course cards, total credits summary,
   and a drop course option.
   =================================================================== */

class Likhesh24BCE0463Dashboard extends Component {
  static contextType = EnrollmentContext;

  constructor(props) {
    super(props);

    // State: track previous enrollment count — Likhesh 24BCE0463
    this.state = {
      likheshPrevEnrollmentCount_24BCE0463: 0,
    };

    console.log('[Likhesh | 24BCE0463] Dashboard class component initialized');
  }

  componentDidMount() {
    // Load enrolled courses on mount — Likhesh 24BCE0463
    const { enrolledCourses } = this.context;
    const likheshMountCount_24BCE0463 = enrolledCourses.length;
    console.log(
      '[Likhesh | 24BCE0463] Dashboard mounted — enrolled courses:',
      likheshMountCount_24BCE0463
    );
    this.setState({
      likheshPrevEnrollmentCount_24BCE0463: likheshMountCount_24BCE0463,
    });
  }

  componentDidUpdate() {
    // Track enrollment count changes — Likhesh 24BCE0463
    const { enrolledCourses } = this.context;
    const likheshCurrentCount_24BCE0463 = enrolledCourses.length;

    if (
      likheshCurrentCount_24BCE0463 !==
      this.state.likheshPrevEnrollmentCount_24BCE0463
    ) {
      console.log(
        '[Likhesh | 24BCE0463] Enrollment count changed from',
        this.state.likheshPrevEnrollmentCount_24BCE0463,
        'to',
        likheshCurrentCount_24BCE0463
      );
      this.setState({
        likheshPrevEnrollmentCount_24BCE0463: likheshCurrentCount_24BCE0463,
      });
    }
  }

  // Method: handle drop course — Likhesh 24BCE0463
  handleDropLikhesh24BCE0463 = (courseId) => {
    const { dropCourse } = this.context;
    dropCourse(courseId);
    console.log('[Likhesh | 24BCE0463] Course dropped from dashboard:', courseId);
  };

  render() {
    const { enrolledCourses, getTotalCredits, student } = this.context;
    const { onNavigate } = this.props;

    // Variable: dashboard stats — Likhesh 24BCE0463
    const likheshTotalCredits_24BCE0463 = getTotalCredits();
    const likheshCourseCount_24BCE0463 = enrolledCourses.length;
    const likheshCoreCount_24BCE0463 = enrolledCourses.filter(
      (c) => c.category === 'Core'
    ).length;
    const likheshElectiveCount_24BCE0463 = enrolledCourses.filter(
      (c) => c.category === 'Elective'
    ).length;

    // Variable: registration check — Likhesh 24BCE0463
    const likheshIsRegistered_24BCE0463 = !!student;

    // If not registered, show registration prompt — Likhesh 24BCE0463
    if (!likheshIsRegistered_24BCE0463) {
      console.log('[Likhesh | 24BCE0463] Dashboard access denied — not registered');
      return (
        <div
          className={styles.dashboardPage}
          id="dashboard-likhesh-24BCE0463"
        >
          <div className="container">
            <div className={styles.emptyDash}>
              <span className={styles.emptyDashIcon}>🔒</span>
              <h3 className={styles.emptyDashTitle}>
                Registration Required — Likhesh | 24BCE0463
              </h3>
              <p className={styles.emptyDashText}>
                You need to register as a student before accessing the dashboard
                and enrolling in courses.
              </p>
              <button
                className={styles.emptyDashBtn}
                onClick={() => onNavigate('register')}
                id="register-prompt-likhesh-24BCE0463"
              >
                📝 Register Now
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        className={styles.dashboardPage}
        id="dashboard-likhesh-24BCE0463"
      >
        <div className="container">
          {/* Header */}
          <div className={styles.dashHeader}>
            <h1 className={styles.dashTitle}>
              My <span>Dashboard</span>
            </h1>
            <p className={styles.dashSub}>
              {`Welcome back, ${student.name} (${student.rollNumber}) — Likhesh | 24BCE0463`}
            </p>
          </div>

          {/* Stats bar */}
          <div className={styles.statsBar}>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.statIconBlue}`}>
                📚
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>
                  {likheshCourseCount_24BCE0463}
                </span>
                <span className={styles.statLabel}>Enrolled Courses</span>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.statIconGreen}`}>
                🎯
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>
                  {likheshTotalCredits_24BCE0463}
                </span>
                <span className={styles.statLabel}>Total Credits</span>
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.statIconOrange}`}>
                📊
              </div>
              <div className={styles.statContent}>
                <span className={styles.statValue}>
                  {likheshCoreCount_24BCE0463} / {likheshElectiveCount_24BCE0463}
                </span>
                <span className={styles.statLabel}>Core / Elective</span>
              </div>
            </div>
          </div>

          {/* Enrolled courses grid */}
          {likheshCourseCount_24BCE0463 > 0 ? (
            <div className={styles.enrolledGrid}>
              {enrolledCourses.map((likheshCourse_24BCE0463, index) => (
                <div
                  key={likheshCourse_24BCE0463.id}
                  className={styles.enrolledCard}
                  id={`enrolled-${likheshCourse_24BCE0463.id}-likhesh-24BCE0463`}
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className={styles.enrolledCardHeader}>
                    <span className={styles.enrolledCode}>
                      {likheshCourse_24BCE0463.code}
                    </span>
                    <span className={styles.enrolledCredits}>
                      {likheshCourse_24BCE0463.credits} Credits
                    </span>
                  </div>
                  <h3 className={styles.enrolledTitle}>
                    {likheshCourse_24BCE0463.title}
                  </h3>
                  <p className={styles.enrolledInstructor}>
                    👤 {likheshCourse_24BCE0463.instructor}
                  </p>
                  <p className={styles.enrolledSchedule}>
                    🗓️ {likheshCourse_24BCE0463.schedule}
                  </p>
                  <p className={styles.enrolledSchedule}>
                    📍 {likheshCourse_24BCE0463.venue}
                  </p>
                  <button
                    className={styles.dropBtn}
                    id={`drop-${likheshCourse_24BCE0463.id}-likhesh-24BCE0463`}
                    onClick={() =>
                      this.handleDropLikhesh24BCE0463(likheshCourse_24BCE0463.id)
                    }
                  >
                    🗑️ Drop Course
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.emptyDash}>
              <span className={styles.emptyDashIcon}>📭</span>
              <h3 className={styles.emptyDashTitle}>No courses enrolled yet</h3>
              <p className={styles.emptyDashText}>
                Start browsing and enroll in courses to build your schedule.
              </p>
              <button
                className={styles.emptyDashBtn}
                onClick={() => onNavigate('courses')}
              >
                Browse Courses →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }
}

Likhesh24BCE0463Dashboard.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

Likhesh24BCE0463Dashboard.defaultProps = {};

export default Likhesh24BCE0463Dashboard;
