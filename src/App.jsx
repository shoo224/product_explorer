import React, { useState, useMemo } from "react";
import products from "./data";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import "./index.css";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="app">
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <header className="app-header">
        <h1 className="app-title">
          <span className="title-icon">🛍️</span>
          Product Explorer
        </h1>
        <p className="app-subtitle">
          Discover amazing products across categories
        </p>
      </header>

      <main className="app-main">
        <div className="controls">
          <SearchBar searchQuery={searchQuery} onSearch={setSearchQuery} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onFilter={setSelectedCategory}
          />
        </div>

        <div className="results-info">
          <span className="results-count">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"} found
          </span>
        </div>

        <ProductList products={filteredProducts} />
      </main>
    </div>
  );
}

export default App;
