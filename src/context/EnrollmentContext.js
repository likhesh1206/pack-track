import React, { createContext, Component } from 'react';
import PropTypes from 'prop-types';

/* ===================================================================
   EnrollmentContext — Likhesh24BCE0463
   Shared state for enrolled courses and student info across all
   components. Uses Context API as required (no Redux / Zustand).
   =================================================================== */

export const EnrollmentContext = createContext();

// Class name incorporates student identity as required
class Likhesh24BCE0463EnrollmentProvider extends Component {
  constructor(props) {
    super(props);
    this.state = {
      likheshStudent_24BCE0463: null,   // student profile info
      enrolledCoursesLikhesh: [],       // enrolled course list
    };
    console.log('[Likhesh | 24BCE0463] EnrollmentProvider initialized');
  }

  // Method: set student info — Likhesh 24BCE0463
  setStudentLikhesh24BCE0463 = (studentInfo) => {
    this.setState({ likheshStudent_24BCE0463: studentInfo });
    console.log('[Likhesh | 24BCE0463] Student profile set:', studentInfo.name);
  };

  // Method: enroll in a course — Likhesh 24BCE0463
  enrollCourseLikhesh24BCE0463 = (course) => {
    this.setState((prevState) => {
      const alreadyEnrolled = prevState.enrolledCoursesLikhesh.some(
        (c) => c.id === course.id
      );
      if (alreadyEnrolled) {
        console.log('[Likhesh | 24BCE0463] Already enrolled in:', course.code);
        return null;
      }

      const likheshAvailableSeats_24BCE0463 = course.totalSeats - course.enrolledCount;
      if (likheshAvailableSeats_24BCE0463 <= 0) {
        console.log('[Likhesh | 24BCE0463] No seats available for:', course.code);
        return null;
      }

      console.log('[Likhesh | 24BCE0463] Enrolled in course:', course.code, course.title);
      return {
        enrolledCoursesLikhesh: [...prevState.enrolledCoursesLikhesh, course],
      };
    });
  };

  // Method: drop a course — Likhesh 24BCE0463
  dropCourseLikhesh24BCE0463 = (courseId) => {
    this.setState((prevState) => {
      const likheshDroppedCourse_24BCE0463 = prevState.enrolledCoursesLikhesh.find(
        (c) => c.id === courseId
      );
      console.log('[Likhesh | 24BCE0463] Dropped course:', likheshDroppedCourse_24BCE0463?.code);
      return {
        enrolledCoursesLikhesh: prevState.enrolledCoursesLikhesh.filter(
          (c) => c.id !== courseId
        ),
      };
    });
  };

  // Method: check enrollment status — Likhesh 24BCE0463
  isEnrolledLikhesh24BCE0463 = (courseId) => {
    return this.state.enrolledCoursesLikhesh.some((c) => c.id === courseId);
  };

  // Method: get total credits — Likhesh 24BCE0463
  getTotalCreditsLikhesh24BCE0463 = () => {
    const likheshTotalCredits_24BCE0463 = this.state.enrolledCoursesLikhesh.reduce(
      (sum, course) => sum + course.credits,
      0
    );
    return likheshTotalCredits_24BCE0463;
  };

  render() {
    const likheshContextValue_24BCE0463 = {
      student: this.state.likheshStudent_24BCE0463,
      enrolledCourses: this.state.enrolledCoursesLikhesh,
      setStudent: this.setStudentLikhesh24BCE0463,
      enrollCourse: this.enrollCourseLikhesh24BCE0463,
      dropCourse: this.dropCourseLikhesh24BCE0463,
      isEnrolled: this.isEnrolledLikhesh24BCE0463,
      getTotalCredits: this.getTotalCreditsLikhesh24BCE0463,
    };

    return (
      <EnrollmentContext.Provider value={likheshContextValue_24BCE0463}>
        {this.props.children}
      </EnrollmentContext.Provider>
    );
  }
}

Likhesh24BCE0463EnrollmentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Likhesh24BCE0463EnrollmentProvider;
