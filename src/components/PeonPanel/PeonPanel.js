import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { PackageContext } from '../../context/PackageContext';
import styles from './PeonPanel.module.css';

/* ===================================================================
   PeonPanel Component — Likhesh | 24BCE0463
   Gate peon's workspace:
     - Receive: find package, verify OTP with delivery agent, assign rack
     - Collect: verify student OTP, hand over
     - Returns: handle return requests, hand package to pickup agent
   Supports on_arrival OTP mode (request from student first).
   =================================================================== */

class Likhesh24BCE0463PeonPanel extends Component {
  static contextType = PackageContext;

  constructor(props) {
    super(props);
    this.state = {
      likheshSearchQuery_24BCE0463: '',
      likheshActiveTab_24BCE0463: 'receive',
      likheshVerifyPackageId_24BCE0463: null,
      likheshVerifyOtp_24BCE0463: '',
      likheshRackSlot_24BCE0463: '',
      likheshFeedback_24BCE0463: null,
      likheshCollectPackageId_24BCE0463: null,
      likheshCollectOtp_24BCE0463: '',
      likheshCollectFeedback_24BCE0463: null,
      likheshReturnFeedback_24BCE0463: null,
    };
    console.log('[Likhesh | 24BCE0463] PeonPanel component initialized');
  }

  handleSearchLikhesh24BCE0463 = (e) => {
    this.setState({ likheshSearchQuery_24BCE0463: e.target.value });
  };

  startVerifyLikhesh24BCE0463 = (packageId) => {
    this.setState({
      likheshVerifyPackageId_24BCE0463: packageId,
      likheshVerifyOtp_24BCE0463: '',
      likheshRackSlot_24BCE0463: '',
      likheshFeedback_24BCE0463: null,
    });
  };

  handleReceiveLikhesh24BCE0463 = () => {
    const { receivePackage } = this.context;
    const { likheshVerifyPackageId_24BCE0463, likheshVerifyOtp_24BCE0463, likheshRackSlot_24BCE0463 } = this.state;

    if (!likheshVerifyOtp_24BCE0463.trim()) {
      this.setState({ likheshFeedback_24BCE0463: { type: 'error', message: 'Enter the OTP from the delivery agent.' } });
      return;
    }
    if (!likheshRackSlot_24BCE0463.trim()) {
      this.setState({ likheshFeedback_24BCE0463: { type: 'error', message: 'Assign a rack slot.' } });
      return;
    }

    const likheshResult_24BCE0463 = receivePackage(
      likheshVerifyPackageId_24BCE0463,
      likheshVerifyOtp_24BCE0463.trim(),
      likheshRackSlot_24BCE0463.trim()
    );

    this.setState({
      likheshFeedback_24BCE0463: { type: likheshResult_24BCE0463.success ? 'success' : 'error', message: likheshResult_24BCE0463.message },
      likheshVerifyPackageId_24BCE0463: likheshResult_24BCE0463.success ? null : likheshVerifyPackageId_24BCE0463,
    });
  };

  // Request OTP from student (on_arrival mode) — Likhesh 24BCE0463
  handleRequestOtpLikhesh24BCE0463 = (packageId) => {
    const { requestOtp } = this.context;
    requestOtp(packageId);
    this.setState({
      likheshFeedback_24BCE0463: { type: 'success', message: 'OTP request sent to student! Waiting for them to provide it...' },
    });
  };

  startCollectLikhesh24BCE0463 = (packageId) => {
    this.setState({
      likheshCollectPackageId_24BCE0463: packageId,
      likheshCollectOtp_24BCE0463: '',
      likheshCollectFeedback_24BCE0463: null,
    });
  };

  handleCollectLikhesh24BCE0463 = () => {
    const { collectPackage } = this.context;
    const { likheshCollectPackageId_24BCE0463, likheshCollectOtp_24BCE0463 } = this.state;

    if (!likheshCollectOtp_24BCE0463.trim()) {
      this.setState({ likheshCollectFeedback_24BCE0463: { type: 'error', message: 'Ask the student for their OTP.' } });
      return;
    }

    const likheshResult_24BCE0463 = collectPackage(likheshCollectPackageId_24BCE0463, likheshCollectOtp_24BCE0463.trim());

    this.setState({
      likheshCollectFeedback_24BCE0463: { type: likheshResult_24BCE0463.success ? 'success' : 'error', message: likheshResult_24BCE0463.message },
      likheshCollectPackageId_24BCE0463: likheshResult_24BCE0463.success ? null : likheshCollectPackageId_24BCE0463,
    });
  };

  // Complete return — Likhesh 24BCE0463
  handleCompleteReturnLikhesh24BCE0463 = (packageId) => {
    const { completeReturn } = this.context;
    const likheshResult_24BCE0463 = completeReturn(packageId);
    this.setState({
      likheshReturnFeedback_24BCE0463: { type: likheshResult_24BCE0463.success ? 'success' : 'error', message: likheshResult_24BCE0463.message },
    });
  };

  formatDateLikhesh24BCE0463 = (dateStr) => {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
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

  getStatusLabelLikhesh24BCE0463 = (status) => {
    switch (status) {
      case 'pending': return '⏳ Awaiting';
      case 'received': return '📥 In Rack';
      case 'collected': return '✅ Collected';
      case 'return_requested': return '↩️ Return Req';
      case 'returned': return '🔄 Returned';
      default: return status;
    }
  };

  render() {
    const { packages, searchPackages, getStats } = this.context;
    const {
      likheshSearchQuery_24BCE0463,
      likheshActiveTab_24BCE0463,
      likheshVerifyPackageId_24BCE0463,
      likheshVerifyOtp_24BCE0463,
      likheshRackSlot_24BCE0463,
      likheshFeedback_24BCE0463,
      likheshCollectPackageId_24BCE0463,
      likheshCollectOtp_24BCE0463,
      likheshCollectFeedback_24BCE0463,
      likheshReturnFeedback_24BCE0463,
    } = this.state;

    const likheshFiltered_24BCE0463 = likheshSearchQuery_24BCE0463
      ? searchPackages(likheshSearchQuery_24BCE0463)
      : packages;

    // Tab-specific filtering — Likhesh 24BCE0463
    let likheshTabFiltered_24BCE0463;
    if (likheshActiveTab_24BCE0463 === 'receive') {
      likheshTabFiltered_24BCE0463 = likheshFiltered_24BCE0463.filter((p) => p.status === 'pending');
    } else if (likheshActiveTab_24BCE0463 === 'collect') {
      likheshTabFiltered_24BCE0463 = likheshFiltered_24BCE0463.filter((p) => p.status === 'received');
    } else {
      likheshTabFiltered_24BCE0463 = likheshFiltered_24BCE0463.filter(
        (p) => p.status === 'return_requested' || p.status === 'returned'
      );
    }

    const likheshStats_24BCE0463 = getStats();

    const likheshRackOptions_24BCE0463 = [
      'A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4',
      'C1', 'C2', 'C3', 'C4', 'D1', 'D2', 'D3', 'D4',
    ];

    return (
      <div className={styles.peonPage} id="peon-panel-likhesh-24BCE0463">
        <div className={styles.container}>
          <div className={styles.header}>
            <div className={styles.headerIcon}>🚪</div>
            <h1 className={styles.headerTitle}>Gate Peon Panel</h1>
            <p className={styles.headerSubtitle}>
              Manage packages: receive, hand over, and process returns.
            </p>
          </div>

          {/* Stats */}
          <div className={styles.statsGrid}>
            <div className={`${styles.statCard} ${styles.statTotal}`}>
              <div className={styles.statValue}>{likheshStats_24BCE0463.total}</div>
              <div className={styles.statLabel}>Total</div>
            </div>
            <div className={`${styles.statCard} ${styles.statPending}`}>
              <div className={styles.statValue}>{likheshStats_24BCE0463.pending}</div>
              <div className={styles.statLabel}>Awaiting</div>
            </div>
            <div className={`${styles.statCard} ${styles.statReceived}`}>
              <div className={styles.statValue}>{likheshStats_24BCE0463.received}</div>
              <div className={styles.statLabel}>In Rack</div>
            </div>
            <div className={`${styles.statCard} ${styles.statCollected}`}>
              <div className={styles.statValue}>{likheshStats_24BCE0463.collected}</div>
              <div className={styles.statLabel}>Collected</div>
            </div>
            <div className={`${styles.statCard} ${styles.statReturn}`}>
              <div className={styles.statValue}>{likheshStats_24BCE0463.returnRequested}</div>
              <div className={styles.statLabel}>Returns</div>
            </div>
          </div>

          {/* Search */}
          <div className={styles.searchBar}>
            <span className={styles.searchIcon}>🔍</span>
            <input className={styles.searchInput} type="text"
              placeholder="Search by Tracking ID, Reg No, Name, or Company..."
              value={likheshSearchQuery_24BCE0463}
              onChange={this.handleSearchLikhesh24BCE0463}
            />
          </div>

          {/* Tabs */}
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${likheshActiveTab_24BCE0463 === 'receive' ? styles.tabActive : ''}`}
              onClick={() => this.setState({ likheshActiveTab_24BCE0463: 'receive', likheshFeedback_24BCE0463: null, likheshCollectFeedback_24BCE0463: null, likheshReturnFeedback_24BCE0463: null })}
            >
              📥 Receive ({likheshStats_24BCE0463.pending})
            </button>
            <button
              className={`${styles.tab} ${likheshActiveTab_24BCE0463 === 'collect' ? styles.tabActive : ''}`}
              onClick={() => this.setState({ likheshActiveTab_24BCE0463: 'collect', likheshFeedback_24BCE0463: null, likheshCollectFeedback_24BCE0463: null, likheshReturnFeedback_24BCE0463: null })}
            >
              🤝 Collect ({likheshStats_24BCE0463.received})
            </button>
            <button
              className={`${styles.tab} ${likheshActiveTab_24BCE0463 === 'returns' ? styles.tabActive : ''}`}
              onClick={() => this.setState({ likheshActiveTab_24BCE0463: 'returns', likheshFeedback_24BCE0463: null, likheshCollectFeedback_24BCE0463: null, likheshReturnFeedback_24BCE0463: null })}
            >
              ↩️ Returns ({likheshStats_24BCE0463.returnRequested})
            </button>
          </div>

          {/* Feedback */}
          {likheshFeedback_24BCE0463 && likheshActiveTab_24BCE0463 === 'receive' && (
            <div className={`${styles.feedback} ${likheshFeedback_24BCE0463.type === 'success' ? styles.feedbackSuccess : styles.feedbackError}`}>
              {likheshFeedback_24BCE0463.message}
            </div>
          )}
          {likheshCollectFeedback_24BCE0463 && likheshActiveTab_24BCE0463 === 'collect' && (
            <div className={`${styles.feedback} ${likheshCollectFeedback_24BCE0463.type === 'success' ? styles.feedbackSuccess : styles.feedbackError}`}>
              {likheshCollectFeedback_24BCE0463.message}
            </div>
          )}
          {likheshReturnFeedback_24BCE0463 && likheshActiveTab_24BCE0463 === 'returns' && (
            <div className={`${styles.feedback} ${likheshReturnFeedback_24BCE0463.type === 'success' ? styles.feedbackSuccess : styles.feedbackError}`}>
              {likheshReturnFeedback_24BCE0463.message}
            </div>
          )}

          {/* Package list */}
          {likheshTabFiltered_24BCE0463.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                {likheshActiveTab_24BCE0463 === 'receive' ? '📭' : likheshActiveTab_24BCE0463 === 'collect' ? '✅' : '↩️'}
              </div>
              <p className={styles.emptyText}>
                {likheshActiveTab_24BCE0463 === 'receive'
                  ? 'No pending packages at the gate.'
                  : likheshActiveTab_24BCE0463 === 'collect'
                  ? 'No packages waiting for collection.'
                  : 'No return requests.'}
              </p>
            </div>
          ) : (
            <div className={styles.packageList}>
              {likheshTabFiltered_24BCE0463.map((pkg) => (
                <div className={styles.packageCard} key={pkg.id}>
                  <div className={styles.packageHeader}>
                    <div className={styles.packageCompany}>
                      <span className={styles.companyIcon}>
                        {pkg.company === 'Amazon' ? '📦' : pkg.company === 'Flipkart' ? '🛒' : '🏷️'}
                      </span>
                      <span className={styles.companyName}>{pkg.company}</span>
                    </div>
                    <span className={`${styles.statusBadge} ${this.getStatusClassLikhesh24BCE0463(pkg.status)}`}>
                      {this.getStatusLabelLikhesh24BCE0463(pkg.status)}
                    </span>
                  </div>

                  <div className={styles.packageDetails}>
                    <div className={styles.detailRow}>
                      <span className={styles.detailLabel}>👤 Student</span>
                      <span className={styles.detailValue}>{pkg.studentName} ({pkg.regNumber})</span>
                    </div>
                    <div className={styles.detailRow}>
                      <span className={styles.detailLabel}>📋 Tracking</span>
                      <span className={`${styles.detailValue} ${styles.trackingValue}`}>{pkg.trackingId}</span>
                    </div>
                    <div className={styles.detailRow}>
                      <span className={styles.detailLabel}>📅 Expected</span>
                      <span className={styles.detailValue}>{pkg.expectedDelivery}</span>
                    </div>
                    <div className={styles.detailRow}>
                      <span className={styles.detailLabel}>🔔 OTP Mode</span>
                      <span className={styles.detailValue}>
                        {pkg.otpMode === 'upfront' ? '🔑 Upfront' : '📲 On Arrival'}
                        {pkg.otpMode === 'on_arrival' && !pkg.otp && ' (not yet provided)'}
                        {pkg.otpMode === 'on_arrival' && pkg.otp && ' ✅ provided'}
                      </span>
                    </div>
                    {pkg.rackSlot && (
                      <div className={styles.detailRow}>
                        <span className={styles.detailLabel}>🗄️ Rack</span>
                        <span className={`${styles.detailValue} ${styles.rackValue}`}>{pkg.rackSlot}</span>
                      </div>
                    )}
                    {pkg.returnReason && (
                      <div className={styles.detailRow}>
                        <span className={styles.detailLabel}>↩️ Return Reason</span>
                        <span className={styles.detailValue}>{pkg.returnReason}</span>
                      </div>
                    )}
                  </div>

                  {/* RECEIVE TAB */}
                  {likheshActiveTab_24BCE0463 === 'receive' && (
                    <>
                      {/* On-arrival mode: need to request OTP first */}
                      {pkg.otpMode === 'on_arrival' && !pkg.otp && !pkg.otpRequested && (
                        <button className={styles.btnRequestOtp}
                          onClick={() => this.handleRequestOtpLikhesh24BCE0463(pkg.id)}>
                          📲 Request OTP from Student
                        </button>
                      )}

                      {pkg.otpMode === 'on_arrival' && !pkg.otp && pkg.otpRequested && (
                        <div className={styles.waitingOtp}>
                          ⏳ Waiting for student to provide OTP...
                        </div>
                      )}

                      {/* Ready to verify (upfront OTP or on_arrival OTP provided) */}
                      {pkg.otp && (
                        <>
                          {likheshVerifyPackageId_24BCE0463 === pkg.id ? (
                            <div className={styles.verifySection}>
                              <div className={styles.verifyRow}>
                                <input className={styles.verifyInput} type="text"
                                  placeholder="Enter OTP from delivery agent"
                                  value={likheshVerifyOtp_24BCE0463}
                                  onChange={(e) => this.setState({ likheshVerifyOtp_24BCE0463: e.target.value })}
                                  maxLength={8}
                                />
                                <select className={styles.rackSelect}
                                  value={likheshRackSlot_24BCE0463}
                                  onChange={(e) => this.setState({ likheshRackSlot_24BCE0463: e.target.value })}>
                                  <option value="">Rack...</option>
                                  {likheshRackOptions_24BCE0463.map((r) => (
                                    <option key={r} value={r}>{r}</option>
                                  ))}
                                </select>
                              </div>
                              <div className={styles.verifyActions}>
                                <button className={styles.btnVerify} onClick={this.handleReceiveLikhesh24BCE0463}>
                                  ✅ Verify & Accept
                                </button>
                                <button className={styles.btnCancel}
                                  onClick={() => this.setState({ likheshVerifyPackageId_24BCE0463: null, likheshFeedback_24BCE0463: null })}>
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button className={styles.btnReceive}
                              onClick={() => this.startVerifyLikhesh24BCE0463(pkg.id)}>
                              📥 Delivery Agent Arrived — Verify OTP
                            </button>
                          )}
                        </>
                      )}
                    </>
                  )}

                  {/* COLLECT TAB */}
                  {likheshActiveTab_24BCE0463 === 'collect' && (
                    <>
                      {likheshCollectPackageId_24BCE0463 === pkg.id ? (
                        <div className={styles.verifySection}>
                          <div className={styles.verifyRow}>
                            <input className={styles.verifyInput} type="text"
                              placeholder="Enter student's OTP"
                              value={likheshCollectOtp_24BCE0463}
                              onChange={(e) => this.setState({ likheshCollectOtp_24BCE0463: e.target.value })}
                              maxLength={8} style={{ flex: 1 }}
                            />
                          </div>
                          <div className={styles.verifyActions}>
                            <button className={styles.btnCollect} onClick={this.handleCollectLikhesh24BCE0463}>
                              🤝 Verify & Hand Over
                            </button>
                            <button className={styles.btnCancel}
                              onClick={() => this.setState({ likheshCollectPackageId_24BCE0463: null, likheshCollectFeedback_24BCE0463: null })}>
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button className={styles.btnCollect}
                          onClick={() => this.startCollectLikhesh24BCE0463(pkg.id)}>
                          🤝 Student Here — Verify & Hand Over
                        </button>
                      )}
                    </>
                  )}

                  {/* RETURNS TAB */}
                  {likheshActiveTab_24BCE0463 === 'returns' && pkg.status === 'return_requested' && (
                    <button className={styles.btnCompleteReturn}
                      onClick={() => this.handleCompleteReturnLikhesh24BCE0463(pkg.id)}>
                      ↩️ Package Picked Up — Complete Return
                    </button>
                  )}

                  {likheshActiveTab_24BCE0463 === 'returns' && pkg.status === 'returned' && (
                    <div className={styles.returnComplete}>
                      ✅ Return completed on {this.formatDateLikhesh24BCE0463(pkg.returnCompletedAt)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
}

Likhesh24BCE0463PeonPanel.propTypes = {
  onNavigate: PropTypes.func.isRequired,
};

export default Likhesh24BCE0463PeonPanel;
