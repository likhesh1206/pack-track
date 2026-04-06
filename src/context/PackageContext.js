import React, { createContext, Component } from 'react';
import PropTypes from 'prop-types';

/* ===================================================================
   PackageContext — Likhesh | 24BCE0463
   Shared state for package tracking system. Manages the full lifecycle:
   Student submission → Peon receives → OTP verify → Student collects → Return
   Supports two OTP modes: 'upfront' and 'on_arrival'.
   =================================================================== */

export const PackageContext = createContext();

class Likhesh24BCE0463PackageProvider extends Component {
  constructor(props) {
    super(props);

    const likheshSavedPackages_24BCE0463 = JSON.parse(
      localStorage.getItem('likhesh_packages_24BCE0463') || '[]'
    );

    this.state = {
      likheshPackages_24BCE0463: likheshSavedPackages_24BCE0463,
    };
    console.log('[Likhesh | 24BCE0463] PackageProvider initialized, loaded', likheshSavedPackages_24BCE0463.length, 'packages');
  }

  persistPackagesLikhesh24BCE0463 = (packages) => {
    localStorage.setItem('likhesh_packages_24BCE0463', JSON.stringify(packages));
  };

  // Method: Student submits a new package request — Likhesh 24BCE0463
  // otpMode: 'upfront' (OTP given now) or 'on_arrival' (OTP given when agent arrives)
  submitPackageLikhesh24BCE0463 = (packageData) => {
    const likheshNewPackage_24BCE0463 = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
      regNumber: packageData.regNumber,
      studentName: packageData.studentName,
      company: packageData.company,
      trackingId: packageData.trackingId,
      expectedDelivery: packageData.expectedDelivery,
      otpMode: packageData.otpMode,                // 'upfront' | 'on_arrival'
      otp: packageData.otpMode === 'upfront' ? packageData.otp : null,
      otpRequested: false,       // peon has requested OTP from student
      status: 'pending',         // pending → received → collected → return_requested → returned
      rackSlot: null,
      receivedAt: null,
      collectedAt: null,
      returnRequested: false,
      returnReason: null,
      returnRequestedAt: null,
      returnCompletedAt: null,
      createdAt: new Date().toISOString(),
    };

    this.setState((prevState) => {
      const likheshUpdated_24BCE0463 = [
        likheshNewPackage_24BCE0463,
        ...prevState.likheshPackages_24BCE0463,
      ];
      this.persistPackagesLikhesh24BCE0463(likheshUpdated_24BCE0463);
      console.log('[Likhesh | 24BCE0463] Package submitted:', likheshNewPackage_24BCE0463.trackingId, 'OTP mode:', likheshNewPackage_24BCE0463.otpMode);
      return { likheshPackages_24BCE0463: likheshUpdated_24BCE0463 };
    });

    return likheshNewPackage_24BCE0463;
  };

  // Method: Peon requests OTP from student (for on_arrival mode) — Likhesh 24BCE0463
  requestOtpLikhesh24BCE0463 = (packageId) => {
    this.setState((prevState) => {
      const likheshUpdated_24BCE0463 = prevState.likheshPackages_24BCE0463.map((p) =>
        p.id === packageId ? { ...p, otpRequested: true } : p
      );
      this.persistPackagesLikhesh24BCE0463(likheshUpdated_24BCE0463);
      console.log('[Likhesh | 24BCE0463] OTP requested for package:', packageId);
      return { likheshPackages_24BCE0463: likheshUpdated_24BCE0463 };
    });
  };

  // Method: Student provides OTP (for on_arrival mode) — Likhesh 24BCE0463
  provideOtpLikhesh24BCE0463 = (packageId, otp) => {
    let likheshResult_24BCE0463 = { success: false, message: '' };
    this.setState((prevState) => {
      const likheshPkg_24BCE0463 = prevState.likheshPackages_24BCE0463.find((p) => p.id === packageId);
      if (!likheshPkg_24BCE0463) {
        likheshResult_24BCE0463 = { success: false, message: 'Package not found.' };
        return null;
      }
      if (!otp || otp.trim().length < 4) {
        likheshResult_24BCE0463 = { success: false, message: 'OTP must be at least 4 characters.' };
        return null;
      }
      const likheshUpdated_24BCE0463 = prevState.likheshPackages_24BCE0463.map((p) =>
        p.id === packageId ? { ...p, otp: otp.trim() } : p
      );
      this.persistPackagesLikhesh24BCE0463(likheshUpdated_24BCE0463);
      likheshResult_24BCE0463 = { success: true, message: 'OTP provided successfully!' };
      console.log('[Likhesh | 24BCE0463] OTP provided for:', packageId);
      return { likheshPackages_24BCE0463: likheshUpdated_24BCE0463 };
    });
    return likheshResult_24BCE0463;
  };

  // Method: Peon receives the package (delivery agent at gate) — Likhesh 24BCE0463
  receivePackageLikhesh24BCE0463 = (packageId, enteredOtp, rackSlot) => {
    let likheshResult_24BCE0463 = { success: false, message: '' };

    this.setState((prevState) => {
      const likheshPkgIndex_24BCE0463 = prevState.likheshPackages_24BCE0463.findIndex(
        (p) => p.id === packageId
      );

      if (likheshPkgIndex_24BCE0463 === -1) {
        likheshResult_24BCE0463 = { success: false, message: 'Package not found.' };
        return null;
      }

      const likheshPkg_24BCE0463 = prevState.likheshPackages_24BCE0463[likheshPkgIndex_24BCE0463];

      if (likheshPkg_24BCE0463.status !== 'pending') {
        likheshResult_24BCE0463 = { success: false, message: 'Package already processed.' };
        return null;
      }

      if (!likheshPkg_24BCE0463.otp) {
        likheshResult_24BCE0463 = { success: false, message: 'Student has not provided OTP yet. Request it first.' };
        return null;
      }

      if (likheshPkg_24BCE0463.otp !== enteredOtp) {
        likheshResult_24BCE0463 = { success: false, message: 'OTP does not match! Verification failed.' };
        return null;
      }

      const likheshUpdatedPackages_24BCE0463 = [...prevState.likheshPackages_24BCE0463];
      likheshUpdatedPackages_24BCE0463[likheshPkgIndex_24BCE0463] = {
        ...likheshPkg_24BCE0463,
        status: 'received',
        rackSlot: rackSlot,
        receivedAt: new Date().toISOString(),
      };

      this.persistPackagesLikhesh24BCE0463(likheshUpdatedPackages_24BCE0463);
      likheshResult_24BCE0463 = { success: true, message: `Package accepted! Assigned to Rack ${rackSlot}. Student notified.` };
      console.log('[Likhesh | 24BCE0463] Package received:', likheshPkg_24BCE0463.trackingId, 'Rack:', rackSlot);
      return { likheshPackages_24BCE0463: likheshUpdatedPackages_24BCE0463 };
    });

    return likheshResult_24BCE0463;
  };

  // Method: Student collects the package — Likhesh 24BCE0463
  collectPackageLikhesh24BCE0463 = (packageId, enteredOtp) => {
    let likheshResult_24BCE0463 = { success: false, message: '' };

    this.setState((prevState) => {
      const likheshPkgIndex_24BCE0463 = prevState.likheshPackages_24BCE0463.findIndex(
        (p) => p.id === packageId
      );

      if (likheshPkgIndex_24BCE0463 === -1) {
        likheshResult_24BCE0463 = { success: false, message: 'Package not found.' };
        return null;
      }

      const likheshPkg_24BCE0463 = prevState.likheshPackages_24BCE0463[likheshPkgIndex_24BCE0463];

      if (likheshPkg_24BCE0463.status !== 'received') {
        likheshResult_24BCE0463 = { success: false, message: 'Package not ready for collection.' };
        return null;
      }

      if (likheshPkg_24BCE0463.otp !== enteredOtp) {
        likheshResult_24BCE0463 = { success: false, message: 'OTP does not match! Cannot hand over package.' };
        return null;
      }

      const likheshUpdatedPackages_24BCE0463 = [...prevState.likheshPackages_24BCE0463];
      likheshUpdatedPackages_24BCE0463[likheshPkgIndex_24BCE0463] = {
        ...likheshPkg_24BCE0463,
        status: 'collected',
        collectedAt: new Date().toISOString(),
      };

      this.persistPackagesLikhesh24BCE0463(likheshUpdatedPackages_24BCE0463);
      likheshResult_24BCE0463 = { success: true, message: 'Package handed over successfully! ✅' };
      console.log('[Likhesh | 24BCE0463] Package collected:', likheshPkg_24BCE0463.trackingId);
      return { likheshPackages_24BCE0463: likheshUpdatedPackages_24BCE0463 };
    });

    return likheshResult_24BCE0463;
  };

  // Method: Student requests a return — Likhesh 24BCE0463
  requestReturnLikhesh24BCE0463 = (packageId, reason) => {
    let likheshResult_24BCE0463 = { success: false, message: '' };

    this.setState((prevState) => {
      const likheshPkgIndex_24BCE0463 = prevState.likheshPackages_24BCE0463.findIndex(
        (p) => p.id === packageId
      );

      if (likheshPkgIndex_24BCE0463 === -1) {
        likheshResult_24BCE0463 = { success: false, message: 'Package not found.' };
        return null;
      }

      const likheshPkg_24BCE0463 = prevState.likheshPackages_24BCE0463[likheshPkgIndex_24BCE0463];

      if (likheshPkg_24BCE0463.status !== 'collected') {
        likheshResult_24BCE0463 = { success: false, message: 'Only collected packages can be returned.' };
        return null;
      }

      const likheshUpdatedPackages_24BCE0463 = [...prevState.likheshPackages_24BCE0463];
      likheshUpdatedPackages_24BCE0463[likheshPkgIndex_24BCE0463] = {
        ...likheshPkg_24BCE0463,
        status: 'return_requested',
        returnRequested: true,
        returnReason: reason,
        returnRequestedAt: new Date().toISOString(),
      };

      this.persistPackagesLikhesh24BCE0463(likheshUpdatedPackages_24BCE0463);
      likheshResult_24BCE0463 = { success: true, message: 'Return request submitted! Drop the package at the gate.' };
      console.log('[Likhesh | 24BCE0463] Return requested:', likheshPkg_24BCE0463.trackingId);
      return { likheshPackages_24BCE0463: likheshUpdatedPackages_24BCE0463 };
    });

    return likheshResult_24BCE0463;
  };

  // Method: Peon completes the return — Likhesh 24BCE0463
  completeReturnLikhesh24BCE0463 = (packageId) => {
    let likheshResult_24BCE0463 = { success: false, message: '' };

    this.setState((prevState) => {
      const likheshPkgIndex_24BCE0463 = prevState.likheshPackages_24BCE0463.findIndex(
        (p) => p.id === packageId
      );

      if (likheshPkgIndex_24BCE0463 === -1) {
        likheshResult_24BCE0463 = { success: false, message: 'Package not found.' };
        return null;
      }

      const likheshPkg_24BCE0463 = prevState.likheshPackages_24BCE0463[likheshPkgIndex_24BCE0463];

      if (likheshPkg_24BCE0463.status !== 'return_requested') {
        likheshResult_24BCE0463 = { success: false, message: 'No return request found.' };
        return null;
      }

      const likheshUpdatedPackages_24BCE0463 = [...prevState.likheshPackages_24BCE0463];
      likheshUpdatedPackages_24BCE0463[likheshPkgIndex_24BCE0463] = {
        ...likheshPkg_24BCE0463,
        status: 'returned',
        returnCompletedAt: new Date().toISOString(),
      };

      this.persistPackagesLikhesh24BCE0463(likheshUpdatedPackages_24BCE0463);
      likheshResult_24BCE0463 = { success: true, message: 'Return completed! Package handed to delivery agent. ↩️' };
      console.log('[Likhesh | 24BCE0463] Return completed:', likheshPkg_24BCE0463.trackingId);
      return { likheshPackages_24BCE0463: likheshUpdatedPackages_24BCE0463 };
    });

    return likheshResult_24BCE0463;
  };

  // Method: search packages — Likhesh 24BCE0463
  searchPackagesLikhesh24BCE0463 = (query) => {
    const likheshQuery_24BCE0463 = query.toLowerCase().trim();
    if (!likheshQuery_24BCE0463) return this.state.likheshPackages_24BCE0463;

    return this.state.likheshPackages_24BCE0463.filter((pkg) => {
      return (
        pkg.trackingId.toLowerCase().includes(likheshQuery_24BCE0463) ||
        pkg.regNumber.toLowerCase().includes(likheshQuery_24BCE0463) ||
        pkg.studentName.toLowerCase().includes(likheshQuery_24BCE0463) ||
        pkg.company.toLowerCase().includes(likheshQuery_24BCE0463)
      );
    });
  };

  // Method: get stats — Likhesh 24BCE0463
  getStatsLikhesh24BCE0463 = () => {
    const pkgs = this.state.likheshPackages_24BCE0463;
    return {
      total: pkgs.length,
      pending: pkgs.filter((p) => p.status === 'pending').length,
      received: pkgs.filter((p) => p.status === 'received').length,
      collected: pkgs.filter((p) => p.status === 'collected').length,
      returnRequested: pkgs.filter((p) => p.status === 'return_requested').length,
      returned: pkgs.filter((p) => p.status === 'returned').length,
    };
  };

  render() {
    const likheshContextValue_24BCE0463 = {
      packages: this.state.likheshPackages_24BCE0463,
      submitPackage: this.submitPackageLikhesh24BCE0463,
      requestOtp: this.requestOtpLikhesh24BCE0463,
      provideOtp: this.provideOtpLikhesh24BCE0463,
      receivePackage: this.receivePackageLikhesh24BCE0463,
      collectPackage: this.collectPackageLikhesh24BCE0463,
      requestReturn: this.requestReturnLikhesh24BCE0463,
      completeReturn: this.completeReturnLikhesh24BCE0463,
      searchPackages: this.searchPackagesLikhesh24BCE0463,
      getStats: this.getStatsLikhesh24BCE0463,
    };

    return (
      <PackageContext.Provider value={likheshContextValue_24BCE0463}>
        {this.props.children}
      </PackageContext.Provider>
    );
  }
}

Likhesh24BCE0463PackageProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Likhesh24BCE0463PackageProvider;
