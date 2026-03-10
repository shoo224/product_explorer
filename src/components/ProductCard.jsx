import React from "react";

const categoryColors = {
  Electronics: { bg: "rgba(99, 102, 241, 0.15)", text: "#818cf8", border: "rgba(99, 102, 241, 0.3)" },
  Clothing: { bg: "rgba(236, 72, 153, 0.15)", text: "#f472b6", border: "rgba(236, 72, 153, 0.3)" },
  Home: { bg: "rgba(52, 211, 153, 0.15)", text: "#6ee7b7", border: "rgba(52, 211, 153, 0.3)" },
};

const categoryIcons = {
  Electronics: "💻",
  Clothing: "👕",
  Home: "🏠",
};

function ProductCard({ product }) {
  const colors = categoryColors[product.category] || {
    bg: "rgba(255,255,255,0.1)",
    text: "#fff",
    border: "rgba(255,255,255,0.2)",
  };

  return (
    <div className="product-card" id={`product-${product.id}`}>
      <div className="card-glow"></div>
      <div className="card-content">
        <div className="card-icon">{categoryIcons[product.category] || "📦"}</div>
        <h3 className="product-name">{product.name}</h3>
        <span
          className="category-badge"
          style={{
            backgroundColor: colors.bg,
            color: colors.text,
            border: `1px solid ${colors.border}`,
          }}
        >
          {product.category}
        </span>
        <div className="product-price">
          <span className="price-symbol">₹</span>
          <span className="price-value">
            {product.price.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
