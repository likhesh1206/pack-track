import React, { useContext, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { EnrollmentContext } from '../../context/EnrollmentContext';
import styles from './Modal.module.css';

/* ===================================================================
   Modal Component — Likhesh | 24BCE0463
   Full course detail overlay with description, schedule, seat bar,
   tags, and enroll/drop action.
   =================================================================== */

function Likhesh24BCE0463Modal({ course, onClose }) {
  const { enrollCourse, dropCourse, isEnrolled, student } =
    useContext(EnrollmentContext);

  // Variable: registration check — Likhesh 24BCE0463
  const likheshIsRegistered_24BCE0463 = !!student;

  // Variable: enrollment & seat state — Likhesh 24BCE0463
  const likheshIsEnrolled_24BCE0463 = isEnrolled(course.id);
  const likheshAvailableSeats_24BCE0463 =
    course.totalSeats - course.enrolledCount;
  const likheshSeatPercent_24BCE0463 =
    (course.enrolledCount / course.totalSeats) * 100;
  const likheshIsFull_24BCE0463 = likheshAvailableSeats_24BCE0463 <= 0;

  console.log(
    '[Likhesh | 24BCE0463] Modal opened for course:',
    course.code,
    '| Enrolled:',
    likheshIsEnrolled_24BCE0463
  );

  // Method: seat bar color — Likhesh 24BCE0463
  const getSeatColorLikhesh24BCE0463 = () => {
    if (likheshSeatPercent_24BCE0463 >= 100) return 'var(--color-seat-full)';
    if (likheshSeatPercent_24BCE0463 >= 80) return 'var(--color-seat-almost-full)';
    return 'var(--color-seat-filled)';
  };

  // Method: handle action click — Likhesh 24BCE0463
  const handleActionLikhesh24BCE0463 = () => {
    if (!likheshIsRegistered_24BCE0463) {
      console.log('[Likhesh | 24BCE0463] Cannot enroll from modal — not registered');
      return;
    }
    if (likheshIsEnrolled_24BCE0463) {
      dropCourse(course.id);
      console.log('[Likhesh | 24BCE0463] Dropped from modal:', course.code);
    } else if (!likheshIsFull_24BCE0463) {
      enrollCourse(course);
      console.log('[Likhesh | 24BCE0463] Enrolled from modal:', course.code);
    }
  };

  // Escape key close — Likhesh 24BCE0463
  const handleEscLikhesh24BCE0463 = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleEscLikhesh24BCE0463);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscLikhesh24BCE0463);
      document.body.style.overflow = '';
    };
  }, [handleEscLikhesh24BCE0463]);

  // Variable: meta info cards data — Likhesh 24BCE0463
  const likheshMetaItems_24BCE0463 = [
    { icon: '👤', label: 'Instructor', value: course.instructor },
    { icon: '🏛️', label: 'Department', value: course.department },
    { icon: '📚', label: 'Credits', value: `${course.credits} Credits` },
    { icon: '📍', label: 'Venue', value: course.venue },
    { icon: '🗓️', label: 'Schedule', value: course.schedule },
    {
      icon: '📂',
      label: 'Category',
      value: course.category,
    },
  ];

  return (
    <div
      className={styles.backdrop}
      id="modal-backdrop-likhesh-24BCE0463"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Course details for ${course.title}`}
    >
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.modalHeaderBg} />
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close modal"
            id="modal-close-likhesh-24BCE0463"
          >
            ✕
          </button>
          <span className={styles.modalCodeBadge}>{course.code}</span>
          <h2 className={styles.modalTitle}>{course.title}</h2>
        </div>

        {/* Body */}
        <div className={styles.modalBody}>
          {/* Meta grid */}
          <div className={styles.modalMeta}>
            {likheshMetaItems_24BCE0463.map((item) => (
              <div className={styles.metaCard} key={item.label}>
                <span className={styles.metaCardIcon}>{item.icon}</span>
                <div className={styles.metaCardContent}>
                  <span className={styles.metaCardLabel}>{item.label}</span>
                  <span className={styles.metaCardValue}>{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className={styles.descSection}>
            <p className={styles.descLabel}>Course Description</p>
            <p className={styles.descText}>{course.description}</p>
          </div>

          {/* Seat bar */}
          <div className={styles.seatSection}>
            <p className={styles.descLabel}>Seat Availability</p>
            <div className={styles.seatInfo}>
              <span className={styles.seatText}>
                {likheshIsFull_24BCE0463
                  ? 'No seats available'
                  : `${likheshAvailableSeats_24BCE0463} seat${
                      likheshAvailableSeats_24BCE0463 !== 1 ? 's' : ''
                    } remaining`}
              </span>
              <span className={styles.seatNumbers}>
                {course.enrolledCount} / {course.totalSeats}
              </span>
            </div>
            <div className={styles.seatTrack}>
              <div
                className={styles.seatFill}
                style={{
                  width: `${Math.min(likheshSeatPercent_24BCE0463, 100)}%`,
                  background: getSeatColorLikhesh24BCE0463(),
                }}
              />
            </div>
          </div>

          {/* Tags */}
          <div className={styles.modalTags}>
            {course.tags.map((tag) => (
              <span key={tag} className={styles.modalTag}>
                {tag}
              </span>
            ))}
          </div>

          {/* Action — Likhesh 24BCE0463 */}
          <div className={styles.modalAction}>
            <button
              id={`modal-action-${course.id}-likhesh-24BCE0463`}
              className={`${styles.modalEnrollBtn} ${
                !likheshIsRegistered_24BCE0463
                  ? styles.modalFullBtn
                  : likheshIsEnrolled_24BCE0463
                  ? styles.modalDropBtn
                  : likheshIsFull_24BCE0463
                  ? styles.modalFullBtn
                  : ''
              }`}
              onClick={handleActionLikhesh24BCE0463}
              disabled={!likheshIsRegistered_24BCE0463 || (likheshIsFull_24BCE0463 && !likheshIsEnrolled_24BCE0463)}
            >
              {!likheshIsRegistered_24BCE0463
                ? '🔒 Register First to Enroll'
                : likheshIsEnrolled_24BCE0463
                ? '🗑️ Drop Course'
                : likheshIsFull_24BCE0463
                ? 'Course Full'
                : '✅ Enroll Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

Likhesh24BCE0463Modal.propTypes = {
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
  onClose: PropTypes.func.isRequired,
};

export default Likhesh24BCE0463Modal;
