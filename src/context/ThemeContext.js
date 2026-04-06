import React, { createContext, Component } from 'react';
import PropTypes from 'prop-types';

/* ===================================================================
   ThemeContext — Likhesh | 24BCE0463
   Dark / Light mode toggle with localStorage persistence.
   =================================================================== */

export const ThemeContext = createContext();

class Likhesh24BCE0463ThemeProvider extends Component {
  constructor(props) {
    super(props);
    const likheshSaved_24BCE0463 = localStorage.getItem('likhesh_theme_24BCE0463') || 'light';
    this.state = { likheshTheme_24BCE0463: likheshSaved_24BCE0463 };
    document.documentElement.setAttribute('data-theme', likheshSaved_24BCE0463);
    console.log('[Likhesh | 24BCE0463] ThemeProvider initialized:', likheshSaved_24BCE0463);
  }

  toggleThemeLikhesh24BCE0463 = () => {
    this.setState((prev) => {
      const likheshNext_24BCE0463 = prev.likheshTheme_24BCE0463 === 'light' ? 'dark' : 'light';
      localStorage.setItem('likhesh_theme_24BCE0463', likheshNext_24BCE0463);
      document.documentElement.setAttribute('data-theme', likheshNext_24BCE0463);
      console.log('[Likhesh | 24BCE0463] Theme toggled to:', likheshNext_24BCE0463);
      return { likheshTheme_24BCE0463: likheshNext_24BCE0463 };
    });
  };

  render() {
    return (
      <ThemeContext.Provider value={{
        theme: this.state.likheshTheme_24BCE0463,
        toggleTheme: this.toggleThemeLikhesh24BCE0463,
      }}>
        {this.props.children}
      </ThemeContext.Provider>
    );
  }
}

Likhesh24BCE0463ThemeProvider.propTypes = { children: PropTypes.node.isRequired };
export default Likhesh24BCE0463ThemeProvider;
