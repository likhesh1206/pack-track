import React from 'react';
import PropTypes from 'prop-types';
import styles from './SearchBar.module.css';

/* ===================================================================
   SearchBar Component — Likhesh | 24BCE0463
   Provides search input, category filter, and sort dropdown.
   =================================================================== */

function Likhesh24BCE0463SearchBar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  sortBy,
  onSortChange,
  resultCount,
}) {
  console.log('[Likhesh | 24BCE0463] SearchBar rendered — query:', searchQuery);

  // Variable: category options — Likhesh 24BCE0463
  const likheshCategoryOptions_24BCE0463 = [
    { value: 'All', label: 'All Categories' },
    { value: 'Core', label: '🎯 Core' },
    { value: 'Elective', label: '✨ Elective' },
  ];

  // Variable: sort options — Likhesh 24BCE0463
  const likheshSortOptions_24BCE0463 = [
    { value: 'title', label: 'Sort by Title' },
    { value: 'credits', label: 'Sort by Credits' },
    { value: 'seats', label: 'Sort by Seats' },
  ];

  return (
    <div className={styles.searchWrapper} id="searchbar-likhesh-24BCE0463">
      <div className={styles.searchBar}>
        {/* Search input */}
        <div className={styles.searchInputWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            id="search-input-likhesh-24BCE0463"
            type="text"
            className={styles.searchInput}
            placeholder="Search by course name, code, instructor, or tag..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search courses"
          />
        </div>

        {/* Filters */}
        <div className={styles.filterGroup}>
          <select
            id="category-filter-likhesh-24BCE0463"
            className={styles.filterSelect}
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value)}
            aria-label="Filter by category"
          >
            {likheshCategoryOptions_24BCE0463.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            id="sort-select-likhesh-24BCE0463"
            className={styles.filterSelect}
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort courses"
          >
            {likheshSortOptions_24BCE0463.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Result count */}
        <span className={styles.resultCount}>
          {resultCount} course{resultCount !== 1 ? 's' : ''} found
        </span>
      </div>
    </div>
  );
}

Likhesh24BCE0463SearchBar.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  categoryFilter: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  sortBy: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
  resultCount: PropTypes.number.isRequired,
};

Likhesh24BCE0463SearchBar.defaultProps = {};

export default Likhesh24BCE0463SearchBar;
