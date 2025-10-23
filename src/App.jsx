import React, { useState, useMemo, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Products from "./pages/Products.jsx";
import Analytics from "./pages/Analytics.jsx";
import Settings from "./pages/Settings.jsx";
import TopBar from "./components/layout/Topbar.jsx";
import Sidebar from "./components/layout/Sidebar.jsx";
import { useProducts } from "./context/ProductContext"; 
import AddProductForm from "./components/products/AddProductForm.jsx";

export default function App() {
  const location = useLocation();
  const { products, setProducts } = useProducts();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Reset search query when route changes
  useEffect(() => {
    setSearchQuery("");
  }, [location.pathname]);

  // Filtered products based on search query
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  return (
    <div className="flex min-h-screen bg-gray-50 transition-colors duration-300">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setShowAddForm={setShowAddForm} 
        />

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  products={products}
                  filteredProducts={filteredProducts}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  setProducts={setProducts}
                />
              }
            />
            <Route
              path="/products"
              element={
                <Products
                  products={products}
                  filteredProducts={filteredProducts}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  setProducts={setProducts}
                />
              }
            />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>

          {showAddForm && (
            <AddProductForm
              onClose={() => setShowAddForm(false)}
              onSubmit={(newProduct) => {
                setProducts([...products, { ...newProduct, id: products.length + 1 }]);
                setShowAddForm(false);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
