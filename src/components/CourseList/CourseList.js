import React from 'react';
import PropTypes from 'prop-types';
import Likhesh24BCE0463CourseCard from '../CourseCard/CourseCard';
import styles from './CourseList.module.css';

/* ===================================================================
   CourseList Component (Functional) — Likhesh | 24BCE0463
   Renders the grid of course cards with empty state handling.
   =================================================================== */

function Likhesh24BCE0463CourseList({ courses, onViewDetails }) {
  // Variable: course count — Likhesh 24BCE0463
  const likheshCourseCount_24BCE0463 = courses.length;

  console.log(
    '[Likhesh | 24BCE0463] CourseList rendered — total courses:',
    likheshCourseCount_24BCE0463
  );

  return (
    <section className={styles.section} id="course-list-likhesh-24BCE0463">
      {/* Section header */}
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          Available <span>Courses</span>
        </h2>
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {likheshCourseCount_24BCE0463 === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>📭</span>
            <p className={styles.emptyTitle}>No courses found</p>
            <p className={styles.emptyText}>
              Try adjusting your search or filters to find courses.
            </p>
          </div>
        ) : (
          courses.map((likheshCourse_24BCE0463, index) => (
            <Likhesh24BCE0463CourseCard
              key={likheshCourse_24BCE0463.id}
              course={likheshCourse_24BCE0463}
              onViewDetails={onViewDetails}
              animationDelay={index * 0.07}
            />
          ))
        )}
      </div>
    </section>
  );
}

Likhesh24BCE0463CourseList.propTypes = {
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    })
  ).isRequired,
  onViewDetails: PropTypes.func.isRequired,
};

Likhesh24BCE0463CourseList.defaultProps = {};

export default Likhesh24BCE0463CourseList;
