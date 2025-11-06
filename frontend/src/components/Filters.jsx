import React from 'react';

export default function Filters({ categories, selectedCats, onToggleCat, sort, onSort }) {
  return (
    <aside className="sidebar-panel">
      <h3>Filters</h3>
      <div className="filter-group">
        <div className="filter-title">Categories</div>
        <ul className="filter-list">
          {categories.map((c) => (
            <li key={c}>
              <label className="filter-item">
                <input type="checkbox" checked={selectedCats.includes(c)} onChange={() => onToggleCat(c)} />
                <span>{c}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className="filter-group">
        <div className="filter-title">Sort</div>
        <select className="sort-select" value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="relevance">Relevance</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </div>
    </aside>
  );
}


