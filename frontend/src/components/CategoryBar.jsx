import React from 'react';

export default function CategoryBar({ categories, active, onClick }) {
  return (
    <div className="category-bar">
      {categories.map((c) => (
        <button
          key={c}
          className={`cat-pill${active === c ? ' active' : ''}`}
          onClick={() => onClick(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}


