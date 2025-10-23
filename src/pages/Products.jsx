import React, { useState, useMemo } from "react";
import ProductGrid from "../components/layout/ProductGrid";
import ProductDetail from "../components/products/ProductDetail";
import AddProductForm from "../components/products/AddProductForm";
import ProductFilters from "../components/products/ProductFilters";
import ProductHeader from "../components/products/ProductHeader";
import ProductStats from "../components/products/ProductStats";
import EmptyState from "../components/products/EmptyState";

export default function Products({
  products,        // all products passed from App.jsx
  searchQuery,
  setSearchQuery,
  setProducts,
}) {
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("score");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Compute unique categories dynamically
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  //Filter + Sort logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filterCategory !== "all") {
      result = result.filter((p) => p.category === filterCategory);
    }

    if (searchQuery.trim() !== "") {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    //3. Sort logic
    result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price":
          return a.price - b.price;
        case "score":
          return (b.score || 0) - (a.score || 0); // descending score
        case "stock":
          return (b.stock || 0) - (a.stock || 0);
        case "date":
          return new Date(b.date || 0) - new Date(a.date || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [products, searchQuery, filterCategory, sortBy]);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <ProductHeader onAddProduct={() => setShowAddForm(true)} />

      <ProductFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        categories={categories}
      />

      {/* Stats */}
      <ProductStats total={products.length} filtered={filteredProducts.length} />

      {/* Product Grid OR Empty State */}
      {filteredProducts.length > 0 ? (
        <ProductGrid
          filteredProducts={filteredProducts}
          setSelectedProduct={setSelectedProduct}
        />
      ) : (
        <EmptyState
          onClear={() => {
            setSearchQuery("");
            setFilterCategory("all");
          }}
        />
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Add Product Modal */}
      {showAddForm && (
        <AddProductForm
          onClose={() => setShowAddForm(false)}
          onSubmit={(newProduct) => {
            setProducts([...products, { ...newProduct, id: products.length + 1 }]);
            setShowAddForm(false);
          }}
        />
      )}
    </div>
  );
}
