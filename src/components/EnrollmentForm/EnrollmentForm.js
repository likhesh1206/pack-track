import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { EnrollmentContext } from '../../context/EnrollmentContext';
import styles from './EnrollmentForm.module.css';

/* ===================================================================
   EnrollmentForm Component (Class) — Likhesh | 24BCE0463
   Controlled form with name, roll number, email, department,
   semester fields with validation. Stores student info in context.
   =================================================================== */

class Likhesh24BCE0463EnrollmentForm extends Component {
  static contextType = EnrollmentContext;

  constructor(props) {
    super(props);

    // State — Likhesh 24BCE0463
    this.state = {
      likheshFormData_24BCE0463: {
        name: '',
        rollNumber: '',
        email: '',
        department: '',
        semester: '',
      },
      likheshErrors_24BCE0463: {},
      likheshSubmitted_24BCE0463: false,
    };

    console.log('[Likhesh | 24BCE0463] EnrollmentForm class component initialized');
  }

  // Method: validate field — Likhesh 24BCE0463
  validateFieldLikhesh24BCE0463 = (fieldName, value) => {
    const likheshValidationErrors_24BCE0463 = {};

    switch (fieldName) {
      case 'name':
        if (!value.trim()) {
          likheshValidationErrors_24BCE0463.name = 'Name is required';
        } else if (value.trim().length < 2) {
          likheshValidationErrors_24BCE0463.name =
            'Name must be at least 2 characters';
        }
        break;
      case 'rollNumber':
        if (!value.trim()) {
          likheshValidationErrors_24BCE0463.rollNumber =
            'Roll number is required';
        } else if (!/^[0-9A-Za-z]+$/.test(value.trim())) {
          likheshValidationErrors_24BCE0463.rollNumber =
            'Roll number must be alphanumeric';
        }
        break;
      case 'email':
        if (!value.trim()) {
          likheshValidationErrors_24BCE0463.email = 'Email is required';
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value.trim())
        ) {
          likheshValidationErrors_24BCE0463.email =
            'Please enter a valid email address';
        }
        break;
      case 'department':
        if (!value) {
          likheshValidationErrors_24BCE0463.department =
            'Please select a department';
        }
        break;
      case 'semester':
        if (!value) {
          likheshValidationErrors_24BCE0463.semester =
            'Please select a semester';
        }
        break;
      default:
        break;
    }

    return likheshValidationErrors_24BCE0463;
  };

  // Method: validate all fields — Likhesh 24BCE0463
  validateAllLikhesh24BCE0463 = () => {
    const { likheshFormData_24BCE0463 } = this.state;
    let likheshAllErrors_24BCE0463 = {};

    Object.keys(likheshFormData_24BCE0463).forEach((field) => {
      const likheshFieldErrors_24BCE0463 = this.validateFieldLikhesh24BCE0463(
        field,
        likheshFormData_24BCE0463[field]
      );
      likheshAllErrors_24BCE0463 = {
        ...likheshAllErrors_24BCE0463,
        ...likheshFieldErrors_24BCE0463,
      };
    });

    return likheshAllErrors_24BCE0463;
  };

  // Method: handle input change — Likhesh 24BCE0463
  handleChangeLikhesh24BCE0463 = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      likheshFormData_24BCE0463: {
        ...prevState.likheshFormData_24BCE0463,
        [name]: value,
      },
      likheshErrors_24BCE0463: {
        ...prevState.likheshErrors_24BCE0463,
        [name]: undefined,
      },
    }));
  };

  // Method: handle blur validation — Likhesh 24BCE0463
  handleBlurLikhesh24BCE0463 = (e) => {
    const { name, value } = e.target;
    const likheshFieldError_24BCE0463 = this.validateFieldLikhesh24BCE0463(
      name,
      value
    );

    this.setState((prevState) => ({
      likheshErrors_24BCE0463: {
        ...prevState.likheshErrors_24BCE0463,
        ...likheshFieldError_24BCE0463,
      },
    }));
  };

  // Method: handle form submit — Likhesh 24BCE0463
  handleSubmitLikhesh24BCE0463 = (e) => {
    e.preventDefault();

    const likheshSubmitErrors_24BCE0463 = this.validateAllLikhesh24BCE0463();

    if (Object.keys(likheshSubmitErrors_24BCE0463).length > 0) {
      this.setState({ likheshErrors_24BCE0463: likheshSubmitErrors_24BCE0463 });
      console.log(
        '[Likhesh | 24BCE0463] Form validation failed:',
        likheshSubmitErrors_24BCE0463
      );
      return;
    }

    // Store in context
    const { setStudent } = this.context;
    setStudent(this.state.likheshFormData_24BCE0463);

    this.setState({ likheshSubmitted_24BCE0463: true });
    console.log(
      '[Likhesh | 24BCE0463] Student registered successfully:',
      this.state.likheshFormData_24BCE0463.name,
      this.state.likheshFormData_24BCE0463.rollNumber
    );
  };

  // Variable: department options — Likhesh 24BCE0463
  likheshDepartments_24BCE0463 = [
    'Computer Science',
    'Electronics',
    'Mechanical',
    'Civil',
    'Information Technology',
    'Mathematics',
    'Humanities',
  ];

  // Variable: semester options — Likhesh 24BCE0463
  likheshSemesters_24BCE0463 = [
    'Semester 1',
    'Semester 2',
    'Semester 3',
    'Semester 4',
    'Semester 5',
    'Semester 6',
    'Semester 7',
    'Semester 8',
  ];

  render() {
    const {
      likheshFormData_24BCE0463,
      likheshErrors_24BCE0463,
      likheshSubmitted_24BCE0463,
    } = this.state;

    const { onNavigate } = this.props;

    // If form already submitted, show success
    if (likheshSubmitted_24BCE0463 || this.context.student) {
      const likheshStudentInfo_24BCE0463 =
        this.context.student || likheshFormData_24BCE0463;

      return (
        <div className={styles.formPage}>
          <div className="container">
            <div
              className={styles.successCard}
              id="registration-success-likhesh-24BCE0463"
            >
              <span className={styles.successIcon}>🎉</span>
              <h2 className={styles.successTitle}>Registration Successful!</h2>
              <p className={styles.successInfo}>
                <strong>Name:</strong> {likheshStudentInfo_24BCE0463.name}
              </p>
              <p className={styles.successInfo}>
                <strong>Roll Number:</strong>{' '}
                {likheshStudentInfo_24BCE0463.rollNumber}
              </p>
              <p className={styles.successInfo}>
                <strong>Email:</strong> {likheshStudentInfo_24BCE0463.email}
              </p>
              <p className={styles.successInfo}>
                <strong>Department:</strong>{' '}
                {likheshStudentInfo_24BCE0463.department}
              </p>
              <p className={styles.successInfo}>
                <strong>Semester:</strong> {likheshStudentInfo_24BCE0463.semester}
              </p>
              <button
                className={styles.successBtn}
                onClick={() => onNavigate('courses')}
              >
                Browse Courses →
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={styles.formPage} id="enrollment-form-likhesh-24BCE0463">
        <div className="container">
          <div className={styles.formCard}>
            {/* Header */}
            <div className={styles.formHeader}>
              <span className={styles.formHeaderIcon}>📝</span>
              <h2 className={styles.formHeaderTitle}>Student Registration</h2>
              <p className={styles.formHeaderSub}>
                Fill in your details to get started — Likhesh | 24BCE0463
              </p>
            </div>

            {/* Form body */}
            <form
              className={styles.formBody}
              onSubmit={this.handleSubmitLikhesh24BCE0463}
              noValidate
            >
              {/* Name field */}
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="name-likhesh-24BCE0463">
                  <span className={styles.formLabelIcon}>👤</span>
                  Full Name <span className={styles.required}>*</span>
                </label>
                <input
                  id="name-likhesh-24BCE0463"
                  type="text"
                  name="name"
                  className={`${styles.formInput} ${
                    likheshErrors_24BCE0463.name ? styles.formInputError : ''
                  }`}
                  placeholder="e.g. Likhesh"
                  value={likheshFormData_24BCE0463.name}
                  onChange={this.handleChangeLikhesh24BCE0463}
                  onBlur={this.handleBlurLikhesh24BCE0463}
                />
                {likheshErrors_24BCE0463.name && (
                  <span className={styles.errorText}>
                    {likheshErrors_24BCE0463.name}
                  </span>
                )}
              </div>

              {/* Roll number field */}
              <div className={styles.formGroup}>
                <label
                  className={styles.formLabel}
                  htmlFor="roll-likhesh-24BCE0463"
                >
                  <span className={styles.formLabelIcon}>🆔</span>
                  Roll Number <span className={styles.required}>*</span>
                </label>
                <input
                  id="roll-likhesh-24BCE0463"
                  type="text"
                  name="rollNumber"
                  className={`${styles.formInput} ${
                    likheshErrors_24BCE0463.rollNumber
                      ? styles.formInputError
                      : ''
                  }`}
                  placeholder="e.g. 24BCE0463"
                  value={likheshFormData_24BCE0463.rollNumber}
                  onChange={this.handleChangeLikhesh24BCE0463}
                  onBlur={this.handleBlurLikhesh24BCE0463}
                />
                {likheshErrors_24BCE0463.rollNumber && (
                  <span className={styles.errorText}>
                    {likheshErrors_24BCE0463.rollNumber}
                  </span>
                )}
              </div>

              {/* Email field */}
              <div className={styles.formGroup}>
                <label
                  className={styles.formLabel}
                  htmlFor="email-likhesh-24BCE0463"
                >
                  <span className={styles.formLabelIcon}>📧</span>
                  Email <span className={styles.required}>*</span>
                </label>
                <input
                  id="email-likhesh-24BCE0463"
                  type="email"
                  name="email"
                  className={`${styles.formInput} ${
                    likheshErrors_24BCE0463.email ? styles.formInputError : ''
                  }`}
                  placeholder="e.g. likhesh.24bce0463@vitap.ac.in"
                  value={likheshFormData_24BCE0463.email}
                  onChange={this.handleChangeLikhesh24BCE0463}
                  onBlur={this.handleBlurLikhesh24BCE0463}
                />
                {likheshErrors_24BCE0463.email && (
                  <span className={styles.errorText}>
                    {likheshErrors_24BCE0463.email}
                  </span>
                )}
              </div>

              {/* Department select */}
              <div className={styles.formGroup}>
                <label
                  className={styles.formLabel}
                  htmlFor="department-likhesh-24BCE0463"
                >
                  <span className={styles.formLabelIcon}>🏛️</span>
                  Department <span className={styles.required}>*</span>
                </label>
                <select
                  id="department-likhesh-24BCE0463"
                  name="department"
                  className={styles.formSelect}
                  value={likheshFormData_24BCE0463.department}
                  onChange={this.handleChangeLikhesh24BCE0463}
                  onBlur={this.handleBlurLikhesh24BCE0463}
                >
                  <option value="">Select Department</option>
                  {this.likheshDepartments_24BCE0463.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {likheshErrors_24BCE0463.department && (
                  <span className={styles.errorText}>
                    {likheshErrors_24BCE0463.department}
                  </span>
                )}
              </div>

              {/* Semester select */}
              <div className={styles.formGroup}>
                <label
                  className={styles.formLabel}
                  htmlFor="semester-likhesh-24BCE0463"
                >
                  <span className={styles.formLabelIcon}>📅</span>
                  Semester <span className={styles.required}>*</span>
                </label>
                <select
                  id="semester-likhesh-24BCE0463"
                  name="semester"
                  className={styles.formSelect}
                  value={likheshFormData_24BCE0463.semester}
                  onChange={this.handleChangeLikhesh24BCE0463}
                  onBlur={this.handleBlurLikhesh24BCE0463}
                >
                  <option value="">Select Semester</option>
                  {this.likheshSemesters_24BCE0463.map((sem) => (
                    <option key={sem} value={sem}>
                      {sem}
                    </option>
                  ))}
                </select>
                {likheshErrors_24BCE0463.semester && (
                  <span className={styles.errorText}>
                    {likheshErrors_24BCE0463.semester}
                  </span>
                )}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className={styles.submitBtn}
                id="submit-btn-likhesh-24BCE0463"
              >
                Register — Likhesh 24BCE0463
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

Likhesh24BCE0463EnrollmentForm.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

Likhesh24BCE0463EnrollmentForm.defaultProps = {};

export default Likhesh24BCE0463EnrollmentForm;
