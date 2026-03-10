import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products }) {
  if (products.length === 0) {
    return (
      <div className="no-results">
        <div className="no-results-icon">🔍</div>
        <h3>No products found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <div
          key={product.id}
          className="product-grid-item"
          style={{ animationDelay: `${index * 0.08}s` }}
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}

export default ProductList;
