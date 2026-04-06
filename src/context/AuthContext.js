import React, { createContext, Component } from 'react';
import PropTypes from 'prop-types';

/* ===================================================================
   AuthContext — Likhesh | 24BCE0463
   Simple role-based auth for Student, Peon, and Admin.
   Stores session in localStorage.
   =================================================================== */

export const AuthContext = createContext();

// Hardcoded credentials — Likhesh 24BCE0463
const LIKHESH_USERS_24BCE0463 = [
  { username: 'student', password: 'student123', role: 'student', name: 'Student User' },
  { username: 'peon', password: 'peon123', role: 'peon', name: 'Gate Peon' },
  { username: 'admin', password: 'admin123', role: 'admin', name: 'Admin' },
  { username: 'likhesh', password: '24BCE0463', role: 'admin', name: 'Likhesh' },
];

class Likhesh24BCE0463AuthProvider extends Component {
  constructor(props) {
    super(props);
    const likheshSession_24BCE0463 = JSON.parse(
      localStorage.getItem('likhesh_auth_24BCE0463') || 'null'
    );
    this.state = {
      likheshUser_24BCE0463: likheshSession_24BCE0463,
    };
    console.log('[Likhesh | 24BCE0463] AuthProvider initialized, user:', likheshSession_24BCE0463?.name || 'none');
  }

  loginLikhesh24BCE0463 = (username, password) => {
    const likheshFound_24BCE0463 = LIKHESH_USERS_24BCE0463.find(
      (u) => u.username === username.toLowerCase().trim() && u.password === password
    );
    if (likheshFound_24BCE0463) {
      const likheshSession_24BCE0463 = {
        username: likheshFound_24BCE0463.username,
        role: likheshFound_24BCE0463.role,
        name: likheshFound_24BCE0463.name,
      };
      localStorage.setItem('likhesh_auth_24BCE0463', JSON.stringify(likheshSession_24BCE0463));
      this.setState({ likheshUser_24BCE0463: likheshSession_24BCE0463 });
      console.log('[Likhesh | 24BCE0463] Login success:', likheshSession_24BCE0463.name);
      return { success: true };
    }
    console.log('[Likhesh | 24BCE0463] Login failed for:', username);
    return { success: false, message: 'Invalid username or password.' };
  };

  logoutLikhesh24BCE0463 = () => {
    localStorage.removeItem('likhesh_auth_24BCE0463');
    this.setState({ likheshUser_24BCE0463: null });
    console.log('[Likhesh | 24BCE0463] Logged out');
  };

  render() {
    return (
      <AuthContext.Provider value={{
        user: this.state.likheshUser_24BCE0463,
        login: this.loginLikhesh24BCE0463,
        logout: this.logoutLikhesh24BCE0463,
      }}>
        {this.props.children}
      </AuthContext.Provider>
    );
  }
}

Likhesh24BCE0463AuthProvider.propTypes = { children: PropTypes.node.isRequired };
export default Likhesh24BCE0463AuthProvider;
