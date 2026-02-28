import React, { useMemo } from 'react';

export default function SearchBar({ query, onQuery }) {
  const placeholder = useMemo(() => 'Search posts, founders, or tags…', []);
  return (
    <div className="searchbar" aria-label="Search posts">
      <span className="icon" role="img" aria-hidden="true">🔎</span>
      <input
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
      />
    </div>
  );
}
