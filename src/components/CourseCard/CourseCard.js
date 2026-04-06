import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import { EnrollmentContext } from '../../context/EnrollmentContext';
import styles from './CourseCard.module.css';

/* ===================================================================
   CourseCard Component — Likhesh | 24BCE0463
   Displays individual course information as a card with seat bar,
   tags, and enroll/drop action button.
   =================================================================== */

function Likhesh24BCE0463CourseCard({ course, onViewDetails, animationDelay }) {
  const { enrollCourse, dropCourse, isEnrolled, student } =
    useContext(EnrollmentContext);

  // Variable: registration check — Likhesh 24BCE0463
  const likheshIsRegistered_24BCE0463 = !!student;

  // Variable: enrollment state — Likhesh 24BCE0463
  const likheshIsEnrolled_24BCE0463 = isEnrolled(course.id);

  // Variable: seat calculations — Likhesh 24BCE0463
  const likheshAvailableSeats_24BCE0463 = course.totalSeats - course.enrolledCount;
  const likheshSeatPercent_24BCE0463 =
    (course.enrolledCount / course.totalSeats) * 100;
  const likheshIsFull_24BCE0463 = likheshAvailableSeats_24BCE0463 <= 0;

  // Method: determine seat bar color — Likhesh 24BCE0463
  const getSeatBarColorLikhesh24BCE0463 = () => {
    if (likheshSeatPercent_24BCE0463 >= 100) return 'var(--color-seat-full)';
    if (likheshSeatPercent_24BCE0463 >= 80) return 'var(--color-seat-almost-full)';
    return 'var(--color-seat-filled)';
  };

  // Method: handle enroll/drop click — Likhesh 24BCE0463
  const handleEnrollClickLikhesh24BCE0463 = (e) => {
    e.stopPropagation();
    if (!likheshIsRegistered_24BCE0463) {
      console.log('[Likhesh | 24BCE0463] Cannot enroll — not registered yet');
      return;
    }
    if (likheshIsEnrolled_24BCE0463) {
      dropCourse(course.id);
      console.log('[Likhesh | 24BCE0463] Dropped from card:', course.code);
    } else if (!likheshIsFull_24BCE0463) {
      enrollCourse(course);
      console.log('[Likhesh | 24BCE0463] Enrolled from card:', course.code);
    }
  };

  // Method: get button text — Likhesh 24BCE0463
  const getButtonTextLikhesh24BCE0463 = () => {
    if (!likheshIsRegistered_24BCE0463) return '🔒 Register First';
    if (likheshIsEnrolled_24BCE0463) return '✓ Enrolled';
    if (likheshIsFull_24BCE0463) return 'Full';
    return 'Enroll';
  };

  // Method: get button class — Likhesh 24BCE0463
  const getButtonClassLikhesh24BCE0463 = () => {
    if (!likheshIsRegistered_24BCE0463) return `${styles.enrollBtn} ${styles.fullBtn}`;
    if (likheshIsEnrolled_24BCE0463) return `${styles.enrollBtn} ${styles.enrolledBtn}`;
    if (likheshIsFull_24BCE0463) return `${styles.enrollBtn} ${styles.fullBtn}`;
    return styles.enrollBtn;
  };

  return (
    <div
      className={styles.card}
      id={`course-card-${course.id}-likhesh-24BCE0463`}
      style={{ animationDelay: `${animationDelay}s` }}
      onClick={() => onViewDetails(course)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onViewDetails(course)}
      aria-label={`View details for ${course.title}`}
    >
      {/* Header — code badge + category */}
      <div className={styles.cardHeader}>
        <span className={styles.courseCode}>{course.code}</span>
        <span
          className={`${styles.categoryBadge} ${
            course.category === 'Core'
              ? styles.categoryCore
              : styles.categoryElective
          }`}
        >
          {course.category}
        </span>
      </div>

      {/* Title */}
      <h3 className={styles.courseTitle}>{course.title}</h3>

      {/* Instructor */}
      <p className={styles.instructor}>
        <span>👤</span> {course.instructor}
      </p>

      {/* Meta info */}
      <div className={styles.metaRow}>
        <span className={styles.metaItem}>📚 {course.credits} Credits</span>
        <span className={styles.metaItem}>📍 {course.venue}</span>
      </div>

      {/* Tags */}
      <div className={styles.tags}>
        {course.tags.slice(0, 3).map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      {/* Seat bar — Likhesh 24BCE0463 */}
      <div className={styles.seatBar}>
        <div className={styles.seatBarLabel}>
          <span className={styles.seatBarLabelText}>Seats</span>
          <span className={styles.seatBarLabelCount}>
            {course.enrolledCount}/{course.totalSeats}
          </span>
        </div>
        <div className={styles.seatBarTrack}>
          <div
            className={styles.seatBarFill}
            style={{
              width: `${Math.min(likheshSeatPercent_24BCE0463, 100)}%`,
              background: getSeatBarColorLikhesh24BCE0463(),
            }}
          />
        </div>
      </div>

      {/* Footer actions */}
      <div className={styles.cardFooter}>
        <button
          className={styles.viewBtn}
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(course);
          }}
        >
          View Details →
        </button>
        <button
          id={`enroll-btn-${course.id}-likhesh-24BCE0463`}
          className={getButtonClassLikhesh24BCE0463()}
          onClick={handleEnrollClickLikhesh24BCE0463}
          disabled={!likheshIsRegistered_24BCE0463 || (likheshIsFull_24BCE0463 && !likheshIsEnrolled_24BCE0463)}
        >
          {getButtonTextLikhesh24BCE0463()}
        </button>
      </div>
    </div>
  );
}

Likhesh24BCE0463CourseCard.propTypes = {
  course: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    code: PropTypes.string.isRequired,
    instructor: PropTypes.string.isRequired,
    department: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
    totalSeats: PropTypes.number.isRequired,
    enrolledCount: PropTypes.number.isRequired,
    schedule: PropTypes.string.isRequired,
    venue: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  onViewDetails: PropTypes.func.isRequired,
  animationDelay: PropTypes.number,
};

Likhesh24BCE0463CourseCard.defaultProps = {
  animationDelay: 0,
};

export default Likhesh24BCE0463CourseCard;
