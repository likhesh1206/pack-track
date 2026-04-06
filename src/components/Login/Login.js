import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { AuthContext } from '../../context/AuthContext';
import styles from './Login.module.css';

/* ===================================================================
   Login Component — Likhesh | 24BCE0463
   Role-based login screen with animated UI.
   Roles: student, peon, admin
   =================================================================== */

class Likhesh24BCE0463Login extends Component {
  static contextType = AuthContext;

  constructor(props) {
    super(props);
    this.state = {
      likheshUsername_24BCE0463: '',
      likheshPassword_24BCE0463: '',
      likheshError_24BCE0463: '',
      likheshLoading_24BCE0463: false,
      likheshShowPassword_24BCE0463: false,
    };
    console.log('[Likhesh | 24BCE0463] Login component initialized');
  }

  handleSubmitLikhesh24BCE0463 = (e) => {
    e.preventDefault();
    const { likheshUsername_24BCE0463, likheshPassword_24BCE0463 } = this.state;

    if (!likheshUsername_24BCE0463.trim() || !likheshPassword_24BCE0463.trim()) {
      this.setState({ likheshError_24BCE0463: 'Please enter both username and password.' });
      return;
    }

    this.setState({ likheshLoading_24BCE0463: true, likheshError_24BCE0463: '' });

    setTimeout(() => {
      const { login } = this.context;
      const likheshResult_24BCE0463 = login(likheshUsername_24BCE0463, likheshPassword_24BCE0463);
      if (!likheshResult_24BCE0463.success) {
        this.setState({
          likheshError_24BCE0463: likheshResult_24BCE0463.message,
          likheshLoading_24BCE0463: false,
        });
      }
    }, 500);
  };

  render() {
    const {
      likheshUsername_24BCE0463,
      likheshPassword_24BCE0463,
      likheshError_24BCE0463,
      likheshLoading_24BCE0463,
      likheshShowPassword_24BCE0463,
    } = this.state;

    console.log('[Likhesh | 24BCE0463] Login rendered');

    return (
      <div className={styles.loginPage} id="login-page-likhesh-24BCE0463">
        <div className={styles.loginCard}>
          {/* Header */}
          <div className={styles.loginHeader}>
            <div className={styles.loginLogo}>📦</div>
            <h1 className={styles.loginTitle}>PackTrack</h1>
            <p className={styles.loginSubtitle}>VIT Campus Package Tracking System</p>
          </div>

          {/* Error */}
          {likheshError_24BCE0463 && (
            <div className={styles.error}>{likheshError_24BCE0463}</div>
          )}

          {/* Form */}
          <form onSubmit={this.handleSubmitLikhesh24BCE0463} className={styles.loginForm}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="login-user-likhesh">
                👤 Username
              </label>
              <input
                id="login-user-likhesh"
                className={styles.input}
                type="text"
                placeholder="Enter username"
                value={likheshUsername_24BCE0463}
                onChange={(e) => this.setState({ likheshUsername_24BCE0463: e.target.value, likheshError_24BCE0463: '' })}
                autoComplete="username"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="login-pass-likhesh">
                🔒 Password
              </label>
              <div className={styles.passwordWrap}>
                <input
                  id="login-pass-likhesh"
                  className={styles.input}
                  type={likheshShowPassword_24BCE0463 ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={likheshPassword_24BCE0463}
                  onChange={(e) => this.setState({ likheshPassword_24BCE0463: e.target.value, likheshError_24BCE0463: '' })}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => this.setState((s) => ({ likheshShowPassword_24BCE0463: !s.likheshShowPassword_24BCE0463 }))}
                >
                  {likheshShowPassword_24BCE0463 ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className={`${styles.loginBtn} ${likheshLoading_24BCE0463 ? styles.loginBtnLoading : ''}`}
              disabled={likheshLoading_24BCE0463}
              id="login-btn-likhesh-24BCE0463"
            >
              {likheshLoading_24BCE0463 ? (
                <><span className={styles.spinner}></span> Signing in...</>
              ) : (
                '🔐 Sign In'
              )}
            </button>
          </form>

          {/* Credentials hint */}
          <div className={styles.credentialHints}>
            <div className={styles.hintTitle}>Demo Credentials</div>
            <div className={styles.hintGrid}>
              <div className={styles.hintCard}>
                <span className={styles.hintRole}>🎓 Student</span>
                <span className={styles.hintCred}>student / student123</span>
              </div>
              <div className={styles.hintCard}>
                <span className={styles.hintRole}>🚪 Peon</span>
                <span className={styles.hintCred}>peon / peon123</span>
              </div>
              <div className={styles.hintCard}>
                <span className={styles.hintRole}>🛡️ Admin</span>
                <span className={styles.hintCred}>admin / admin123</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className={styles.loginFooter}>
            <span>Built by <strong>Likhesh — 24BCE0463</strong></span>
          </div>
        </div>
      </div>
    );
  }
}

Likhesh24BCE0463Login.propTypes = {};
export default Likhesh24BCE0463Login;
