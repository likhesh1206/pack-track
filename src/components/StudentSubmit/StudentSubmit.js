import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { PackageContext } from '../../context/PackageContext';
import styles from './StudentSubmit.module.css';

/* ===================================================================
   StudentSubmit Component — Likhesh | 24BCE0463
   Step 1: Student fills package details.
   OTP choice: provide upfront OR select "OTP when agent arrives".
   Also includes: My Packages view with return capability.
   =================================================================== */

class Likhesh24BCE0463StudentSubmit extends Component {
  static contextType = PackageContext;

  constructor(props) {
    super(props);
    this.state = {
      likheshTab_24BCE0463: 'submit',  // 'submit' | 'mypackages'
      likheshRegNumber_24BCE0463: '',
      likheshStudentName_24BCE0463: '',
      likheshCompany_24BCE0463: '',
      likheshTrackingId_24BCE0463: '',
      likheshExpectedDelivery_24BCE0463: '',
      likheshOtpMode_24BCE0463: 'upfront',  // 'upfront' | 'on_arrival'
      likheshOtp_24BCE0463: '',
      likheshFeedback_24BCE0463: null,
      likheshSubmitting_24BCE0463: false,
      // My packages
      likheshMyRegSearch_24BCE0463: '',
      likheshReturnPkgId_24BCE0463: null,
      likheshReturnReason_24BCE0463: '',
      likheshReturnFeedback_24BCE0463: null,
      // OTP provide for on_arrival
      likheshProvidePkgId_24BCE0463: null,
      likheshProvideOtp_24BCE0463: '',
      likheshProvideFeedback_24BCE0463: null,
    };
    console.log('[Likhesh | 24BCE0463] StudentSubmit component initialized');
  }

  handleInputChangeLikhesh24BCE0463 = (field, value) => {
    this.setState({ [field]: value, likheshFeedback_24BCE0463: null });
  };

  validateFormLikhesh24BCE0463 = () => {
    const {
      likheshRegNumber_24BCE0463,
      likheshStudentName_24BCE0463,
      likheshCompany_24BCE0463,
      likheshTrackingId_24BCE0463,
      likheshExpectedDelivery_24BCE0463,
      likheshOtpMode_24BCE0463,
      likheshOtp_24BCE0463,
    } = this.state;

    if (!likheshRegNumber_24BCE0463.trim()) return 'Registration Number is required.';
    if (!likheshStudentName_24BCE0463.trim()) return 'Student Name is required.';
    if (!likheshCompany_24BCE0463.trim()) return 'Company name is required.';
    if (!likheshTrackingId_24BCE0463.trim()) return 'Tracking ID is required.';
    if (!likheshExpectedDelivery_24BCE0463) return 'Expected Delivery Date is required.';
    if (likheshOtpMode_24BCE0463 === 'upfront' && (!likheshOtp_24BCE0463.trim() || likheshOtp_24BCE0463.trim().length < 4))
      return 'OTP must be at least 4 characters.';

    return null;
  };

  handleSubmitLikhesh24BCE0463 = (e) => {
    e.preventDefault();

    const likheshError_24BCE0463 = this.validateFormLikhesh24BCE0463();
    if (likheshError_24BCE0463) {
      this.setState({ likheshFeedback_24BCE0463: { type: 'error', message: likheshError_24BCE0463 } });
      return;
    }

    this.setState({ likheshSubmitting_24BCE0463: true });

    const { submitPackage } = this.context;
    const likheshResult_24BCE0463 = submitPackage({
      regNumber: this.state.likheshRegNumber_24BCE0463.trim(),
      studentName: this.state.likheshStudentName_24BCE0463.trim(),
      company: this.state.likheshCompany_24BCE0463.trim(),
      trackingId: this.state.likheshTrackingId_24BCE0463.trim(),
      expectedDelivery: this.state.likheshExpectedDelivery_24BCE0463,
      otpMode: this.state.likheshOtpMode_24BCE0463,
      otp: this.state.likheshOtpMode_24BCE0463 === 'upfront' ? this.state.likheshOtp_24BCE0463.trim() : null,
    });

    setTimeout(() => {
      const likheshMsg_24BCE0463 = this.state.likheshOtpMode_24BCE0463 === 'upfront'
        ? `📦 Package submitted! Tracking: ${likheshResult_24BCE0463.trackingId}. You'll be notified when it arrives.`
        : `📦 Package submitted! Tracking: ${likheshResult_24BCE0463.trackingId}. You'll be asked for OTP when the delivery agent arrives.`;

      this.setState({
        likheshRegNumber_24BCE0463: '',
        likheshStudentName_24BCE0463: '',
        likheshCompany_24BCE0463: '',
        likheshTrackingId_24BCE0463: '',
        likheshExpectedDelivery_24BCE0463: '',
        likheshOtpMode_24BCE0463: 'upfront',
        likheshOtp_24BCE0463: '',
        likheshSubmitting_24BCE0463: false,
        likheshFeedback_24BCE0463: { type: 'success', message: likheshMsg_24BCE0463 },
      });
    }, 600);
  };

  // Return request — Likhesh 24BCE0463
  handleReturnLikhesh24BCE0463 = () => {
    const { requestReturn } = this.context;
    const { likheshReturnPkgId_24BCE0463, likheshReturnReason_24BCE0463 } = this.state;
    if (!likheshReturnReason_24BCE0463.trim()) {
      this.setState({ likheshReturnFeedback_24BCE0463: { type: 'error', message: 'Please provide a reason for return.' } });
      return;
    }
    const likheshResult_24BCE0463 = requestReturn(likheshReturnPkgId_24BCE0463, likheshReturnReason_24BCE0463.trim());
    this.setState({
      likheshReturnFeedback_24BCE0463: { type: likheshResult_24BCE0463.success ? 'success' : 'error', message: likheshResult_24BCE0463.message },
      likheshReturnPkgId_24BCE0463: likheshResult_24BCE0463.success ? null : likheshReturnPkgId_24BCE0463,
      likheshReturnReason_24BCE0463: likheshResult_24BCE0463.success ? '' : likheshReturnReason_24BCE0463,
    });
  };

  // Provide OTP (on_arrival mode) — Likhesh 24BCE0463
  handleProvideOtpLikhesh24BCE0463 = () => {
    const { provideOtp } = this.context;
    const { likheshProvidePkgId_24BCE0463, likheshProvideOtp_24BCE0463 } = this.state;
    const likheshResult_24BCE0463 = provideOtp(likheshProvidePkgId_24BCE0463, likheshProvideOtp_24BCE0463);
    this.setState({
      likheshProvideFeedback_24BCE0463: { type: likheshResult_24BCE0463.success ? 'success' : 'error', message: likheshResult_24BCE0463.message },
      likheshProvidePkgId_24BCE0463: likheshResult_24BCE0463.success ? null : likheshProvidePkgId_24BCE0463,
      likheshProvideOtp_24BCE0463: likheshResult_24BCE0463.success ? '' : likheshProvideOtp_24BCE0463,
    });
  };

  likheshCompanyOptions_24BCE0463 = [
    'Amazon', 'Flipkart', 'Myntra', 'Meesho', 'Ajio',
    'Swiggy Instamart', 'Blinkit', 'Zepto', 'Nykaa',
    'Apple Store', 'Samsung', 'Other',
  ];

  likheshReturnReasons_24BCE0463 = [
    'Wrong item received',
    'Damaged product',
    'Changed my mind',
    'Better price elsewhere',
    'Product not as described',
    'Other',
  ];

  getStatusLabelLikhesh24BCE0463 = (status) => {
    switch (status) {
      case 'pending': return '⏳ Awaiting Delivery';
      case 'received': return '📥 Ready to Collect';
      case 'collected': return '✅ Collected';
      case 'return_requested': return '↩️ Return Requested';
      case 'returned': return '🔄 Returned';
      default: return status;
    }
  };

  getStatusClassLikhesh24BCE0463 = (status) => {
    switch (status) {
      case 'pending': return styles.statusPending;
      case 'received': return styles.statusReceived;
      case 'collected': return styles.statusCollected;
      case 'return_requested': return styles.statusReturnReq;
      case 'returned': return styles.statusReturned;
      default: return '';
    }
  };

  render() {
    const { packages } = this.context;
    const {
      likheshTab_24BCE0463,
      likheshRegNumber_24BCE0463,
      likheshStudentName_24BCE0463,
      likheshCompany_24BCE0463,
      likheshTrackingId_24BCE0463,
      likheshExpectedDelivery_24BCE0463,
      likheshOtpMode_24BCE0463,
      likheshOtp_24BCE0463,
      likheshFeedback_24BCE0463,
      likheshSubmitting_24BCE0463,
      likheshMyRegSearch_24BCE0463,
      likheshReturnPkgId_24BCE0463,
      likheshReturnReason_24BCE0463,
      likheshReturnFeedback_24BCE0463,
      likheshProvidePkgId_24BCE0463,
      likheshProvideOtp_24BCE0463,
      likheshProvideFeedback_24BCE0463,
    } = this.state;

    // My packages filter — Likhesh 24BCE0463
    const likheshMyPackages_24BCE0463 = likheshMyRegSearch_24BCE0463.trim()
      ? packages.filter((p) => p.regNumber.toLowerCase() === likheshMyRegSearch_24BCE0463.trim().toLowerCase())
      : [];

    // Find packages with pending OTP requests (on_arrival + requested + not provided) — Likhesh 24BCE0463
    const likheshOtpPendingPackages_24BCE0463 = packages.filter(
      (p) => p.otpMode === 'on_arrival' && p.otpRequested && !p.otp && p.status === 'pending'
    );

    return (
      <div className={styles.submitPage} id="student-submit-likhesh-24BCE0463">
        <div className={styles.container}>
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerIcon}>📦</div>
            <h1 className={styles.headerTitle}>Student Package Portal</h1>
            <p className={styles.headerSubtitle}>
              Submit package details or track & manage your deliveries
            </p>
          </div>

          {/* ===== URGENT OTP NOTIFICATION BANNER — Likhesh 24BCE0463 ===== */}
          {likheshOtpPendingPackages_24BCE0463.length > 0 && (
            <div
              className={styles.otpUrgentBanner}
              onClick={() => {
                // Auto-switch to My Packages and pre-fill reg number
                const firstPkg = likheshOtpPendingPackages_24BCE0463[0];
                this.setState({
                  likheshTab_24BCE0463: 'mypackages',
                  likheshMyRegSearch_24BCE0463: firstPkg.regNumber,
                });
              }}
              role="button"
              tabIndex={0}
              id="otp-urgent-banner-likhesh-24BCE0463"
            >
              <div className={styles.otpUrgentIcon}>🔔</div>
              <div className={styles.otpUrgentContent}>
                <strong>OTP Required!</strong>
                <span>
                  {likheshOtpPendingPackages_24BCE0463.length === 1
                    ? `Delivery agent is at the gate for your ${likheshOtpPendingPackages_24BCE0463[0].company} package (${likheshOtpPendingPackages_24BCE0463[0].trackingId}). Tap here to provide OTP.`
                    : `${likheshOtpPendingPackages_24BCE0463.length} packages need your OTP! Delivery agents waiting at gate. Tap here to provide.`
                  }
                </span>
              </div>
              <div className={styles.otpUrgentArrow}>→</div>
            </div>
          )}

          {/* Tabs — Likhesh 24BCE0463 */}
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${likheshTab_24BCE0463 === 'submit' ? styles.tabActive : ''}`}
              onClick={() => this.setState({ likheshTab_24BCE0463: 'submit' })}
            >
              📤 Submit Package
            </button>
            <button
              className={`${styles.tab} ${likheshTab_24BCE0463 === 'mypackages' ? styles.tabActive : ''}`}
              onClick={() => this.setState({ likheshTab_24BCE0463: 'mypackages' })}
            >
              📋 My Packages
              {likheshOtpPendingPackages_24BCE0463.length > 0 && (
                <span className={styles.tabBadge}>{likheshOtpPendingPackages_24BCE0463.length}</span>
              )}
            </button>
          </div>

          {/* ===== SUBMIT TAB ===== */}
          {likheshTab_24BCE0463 === 'submit' && (
            <>
              {/* Steps Visual */}
              <div className={styles.stepsVisual}>
                <div className={`${styles.step} ${styles.stepActive}`}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepLabel}>You Submit</div>
                </div>
                <div className={styles.stepLine}></div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepLabel}>Arrives at Gate</div>
                </div>
                <div className={styles.stepLine}></div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepLabel}>Peon Verifies</div>
                </div>
                <div className={styles.stepLine}></div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>4</div>
                  <div className={styles.stepLabel}>You Collect</div>
                </div>
              </div>

              {likheshFeedback_24BCE0463 && (
                <div className={`${styles.feedback} ${likheshFeedback_24BCE0463.type === 'success' ? styles.feedbackSuccess : styles.feedbackError}`}>
                  {likheshFeedback_24BCE0463.message}
                </div>
              )}

              <form className={styles.form} onSubmit={this.handleSubmitLikhesh24BCE0463}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="submit-reg-likhesh">
                      <span className={styles.labelIcon}>🎓</span> Registration Number
                    </label>
                    <input id="submit-reg-likhesh" className={styles.input} type="text"
                      placeholder="e.g. 24BCE0463" value={likheshRegNumber_24BCE0463}
                      onChange={(e) => this.handleInputChangeLikhesh24BCE0463('likheshRegNumber_24BCE0463', e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="submit-name-likhesh">
                      <span className={styles.labelIcon}>👤</span> Student Name
                    </label>
                    <input id="submit-name-likhesh" className={styles.input} type="text"
                      placeholder="e.g. Likhesh" value={likheshStudentName_24BCE0463}
                      onChange={(e) => this.handleInputChangeLikhesh24BCE0463('likheshStudentName_24BCE0463', e.target.value)}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="submit-company-likhesh">
                      <span className={styles.labelIcon}>🏢</span> Company
                    </label>
                    <select id="submit-company-likhesh" className={styles.select}
                      value={likheshCompany_24BCE0463}
                      onChange={(e) => this.handleInputChangeLikhesh24BCE0463('likheshCompany_24BCE0463', e.target.value)}>
                      <option value="">Select company...</option>
                      {this.likheshCompanyOptions_24BCE0463.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="submit-tracking-likhesh">
                      <span className={styles.labelIcon}>📋</span> Tracking ID
                    </label>
                    <input id="submit-tracking-likhesh" className={styles.input} type="text"
                      placeholder="e.g. AWB123456789" value={likheshTrackingId_24BCE0463}
                      onChange={(e) => this.handleInputChangeLikhesh24BCE0463('likheshTrackingId_24BCE0463', e.target.value)}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="submit-date-likhesh">
                      <span className={styles.labelIcon}>📅</span> Expected Delivery Date
                    </label>
                    <input id="submit-date-likhesh" className={styles.input} type="date"
                      value={likheshExpectedDelivery_24BCE0463}
                      onChange={(e) => this.handleInputChangeLikhesh24BCE0463('likheshExpectedDelivery_24BCE0463', e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      <span className={styles.labelIcon}>🔔</span> OTP Timing
                    </label>
                    <div className={styles.otpModeToggle}>
                      <button type="button"
                        className={`${styles.otpModeBtn} ${likheshOtpMode_24BCE0463 === 'upfront' ? styles.otpModeBtnActive : ''}`}
                        onClick={() => this.setState({ likheshOtpMode_24BCE0463: 'upfront' })}>
                        🔑 I have OTP now
                      </button>
                      <button type="button"
                        className={`${styles.otpModeBtn} ${likheshOtpMode_24BCE0463 === 'on_arrival' ? styles.otpModeBtnActive : ''}`}
                        onClick={() => this.setState({ likheshOtpMode_24BCE0463: 'on_arrival' })}>
                        📲 OTP when agent arrives
                      </button>
                    </div>
                  </div>
                </div>

                {/* OTP input — only shown when upfront */}
                {likheshOtpMode_24BCE0463 === 'upfront' && (
                  <div className={styles.formRow}>
                    <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                      <label className={styles.label} htmlFor="submit-otp-likhesh">
                        <span className={styles.labelIcon}>🔑</span> OTP (from company SMS)
                      </label>
                      <input id="submit-otp-likhesh" className={styles.input} type="text"
                        placeholder="Enter OTP from SMS" value={likheshOtp_24BCE0463}
                        onChange={(e) => this.handleInputChangeLikhesh24BCE0463('likheshOtp_24BCE0463', e.target.value)}
                        maxLength={8}
                      />
                    </div>
                  </div>
                )}

                {likheshOtpMode_24BCE0463 === 'on_arrival' && (
                  <div className={styles.otpNote}>
                    <span>📲</span>
                    <p>The gate peon will request your OTP when the delivery agent arrives. You'll see a notification in "My Packages" tab. Provide it then.</p>
                  </div>
                )}

                <button type="submit"
                  className={`${styles.submitBtn} ${likheshSubmitting_24BCE0463 ? styles.submitBtnLoading : ''}`}
                  disabled={likheshSubmitting_24BCE0463}>
                  {likheshSubmitting_24BCE0463 ? (
                    <><span className={styles.spinner}></span> Submitting...</>
                  ) : (
                    '📤 Submit Package Request'
                  )}
                </button>
              </form>

              <div className={styles.infoNote}>
                <span className={styles.infoIcon}>💡</span>
                <p><strong>How it works:</strong> Submit your package info. If you have the OTP now, enter it. If your company sends OTP only when the agent arrives, select "OTP when agent arrives" — you'll provide it later.</p>
              </div>
            </>
          )}

          {/* ===== MY PACKAGES TAB ===== */}
          {likheshTab_24BCE0463 === 'mypackages' && (
            <>
              <div className={styles.searchBar}>
                <span className={styles.searchIcon}>🔍</span>
                <input className={styles.searchInput} type="text"
                  placeholder="Enter your Registration Number to see packages..."
                  value={likheshMyRegSearch_24BCE0463}
                  onChange={(e) => this.setState({ likheshMyRegSearch_24BCE0463: e.target.value })}
                />
              </div>

              {likheshReturnFeedback_24BCE0463 && (
                <div className={`${styles.feedback} ${likheshReturnFeedback_24BCE0463.type === 'success' ? styles.feedbackSuccess : styles.feedbackError}`}>
                  {likheshReturnFeedback_24BCE0463.message}
                </div>
              )}
              {likheshProvideFeedback_24BCE0463 && (
                <div className={`${styles.feedback} ${likheshProvideFeedback_24BCE0463.type === 'success' ? styles.feedbackSuccess : styles.feedbackError}`}>
                  {likheshProvideFeedback_24BCE0463.message}
                </div>
              )}

              {!likheshMyRegSearch_24BCE0463.trim() ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>🎓</div>
                  <p className={styles.emptyText}>Enter your Registration Number above to view your packages.</p>
                </div>
              ) : likheshMyPackages_24BCE0463.length === 0 ? (
                <div className={styles.emptyState}>
                  <div className={styles.emptyIcon}>📭</div>
                  <p className={styles.emptyText}>No packages found for "{likheshMyRegSearch_24BCE0463}".</p>
                </div>
              ) : (
                <div className={styles.myPackageList}>
                  {likheshMyPackages_24BCE0463.map((pkg) => (
                    <div className={styles.myPackageCard} key={pkg.id}>
                      <div className={styles.myPkgHeader}>
                        <span className={styles.myPkgCompany}>
                          {pkg.company === 'Amazon' ? '📦' : pkg.company === 'Flipkart' ? '🛒' : '🏷️'} {pkg.company}
                        </span>
                        <span className={`${styles.myPkgStatus} ${this.getStatusClassLikhesh24BCE0463(pkg.status)}`}>
                          {this.getStatusLabelLikhesh24BCE0463(pkg.status)}
                        </span>
                      </div>
                      <div className={styles.myPkgDetails}>
                        <div><span className={styles.myPkgLabel}>Tracking:</span> <span className={styles.myPkgTracking}>{pkg.trackingId}</span></div>
                        <div><span className={styles.myPkgLabel}>Expected:</span> {pkg.expectedDelivery}</div>
                        <div><span className={styles.myPkgLabel}>OTP Mode:</span> {pkg.otpMode === 'upfront' ? '🔑 Provided upfront' : '📲 On arrival'}</div>
                        {pkg.rackSlot && <div><span className={styles.myPkgLabel}>Rack:</span> <span className={styles.rackBadge}>{pkg.rackSlot}</span></div>}
                        {pkg.returnReason && <div><span className={styles.myPkgLabel}>Return Reason:</span> {pkg.returnReason}</div>}
                      </div>

                      {/* OTP requested notification — Likhesh 24BCE0463 */}
                      {pkg.otpMode === 'on_arrival' && pkg.otpRequested && !pkg.otp && pkg.status === 'pending' && (
                        <>
                          <div className={styles.otpAlert}>
                            🔔 <strong>OTP Requested!</strong> The delivery agent is at the gate. Please provide your OTP.
                          </div>
                          {likheshProvidePkgId_24BCE0463 === pkg.id ? (
                            <div className={styles.provideOtpSection}>
                              <input className={styles.input} type="text" placeholder="Enter your OTP"
                                value={likheshProvideOtp_24BCE0463}
                                onChange={(e) => this.setState({ likheshProvideOtp_24BCE0463: e.target.value })}
                                maxLength={8}
                              />
                              <div className={styles.provideOtpActions}>
                                <button className={styles.btnProvide} onClick={this.handleProvideOtpLikhesh24BCE0463}>
                                  ✅ Send OTP
                                </button>
                                <button className={styles.btnCancel}
                                  onClick={() => this.setState({ likheshProvidePkgId_24BCE0463: null })}>
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button className={styles.btnProvideOtp}
                              onClick={() => this.setState({ likheshProvidePkgId_24BCE0463: pkg.id, likheshProvideOtp_24BCE0463: '' })}>
                              🔑 Provide OTP Now
                            </button>
                          )}
                        </>
                      )}

                      {pkg.otpMode === 'on_arrival' && pkg.otp && pkg.status === 'pending' && (
                        <div className={styles.otpProvided}>✅ OTP provided. Waiting for peon to verify with delivery agent.</div>
                      )}

                      {/* Return button — Likhesh 24BCE0463 */}
                      {pkg.status === 'collected' && (
                        <>
                          {likheshReturnPkgId_24BCE0463 === pkg.id ? (
                            <div className={styles.returnSection}>
                              <select className={styles.select} value={likheshReturnReason_24BCE0463}
                                onChange={(e) => this.setState({ likheshReturnReason_24BCE0463: e.target.value })}>
                                <option value="">Select return reason...</option>
                                {this.likheshReturnReasons_24BCE0463.map((r) => (
                                  <option key={r} value={r}>{r}</option>
                                ))}
                              </select>
                              <div className={styles.returnActions}>
                                <button className={styles.btnReturn} onClick={this.handleReturnLikhesh24BCE0463}>
                                  ↩️ Confirm Return
                                </button>
                                <button className={styles.btnCancel}
                                  onClick={() => this.setState({ likheshReturnPkgId_24BCE0463: null })}>
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button className={styles.btnInitiateReturn}
                              onClick={() => this.setState({ likheshReturnPkgId_24BCE0463: pkg.id, likheshReturnReason_24BCE0463: '' })}>
                              ↩️ Return This Package
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }
}

Likhesh24BCE0463StudentSubmit.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

export default Likhesh24BCE0463StudentSubmit;
