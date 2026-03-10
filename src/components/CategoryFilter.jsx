import React from "react";

const categories = ["All", "Electronics", "Clothing", "Home"];

function CategoryFilter({ selectedCategory, onFilter }) {
  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          id={`filter-${category.toLowerCase()}`}
          className={`category-pill ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => onFilter(category)}
        >
          <span className="pill-icon">
            {category === "All" && "🛒"}
            {category === "Electronics" && "💻"}
            {category === "Clothing" && "👕"}
            {category === "Home" && "🏠"}
          </span>
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
