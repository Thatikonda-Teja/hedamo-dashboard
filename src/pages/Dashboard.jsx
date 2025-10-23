import StatsCards from "../components/layout/StatsCards";
import ProductDetail from "../components/products/ProductDetail";
import ProductGrid from "../components/layout/ProductGrid";
import { useState, useMemo } from "react";

const Dashboard = ({
  products,
  filteredProducts, // receive filteredProducts from App.jsx
}) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
 
  // Stats calculation
  const stats = useMemo(() => {
    const avgScore = Math.round(products.reduce((sum, p) => sum + p.score, 0) / products.length);
    const activeProducts = products.filter((p) => p.status === "active").length;
    const totalFlags = products.reduce((sum, p) => sum + p.flags.length, 0);
    return { avgScore, activeProducts, totalProducts: products.length, totalFlags };
  }, [products]);
  
  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          <StatsCards stats={stats} />
          <h2 className="text-2xl font-semibold text-gray-800 m-4">
            Recent Products
          </h2>
          <ProductGrid filteredProducts={filteredProducts} setSelectedProduct={setSelectedProduct} />
        </div>
      </div>
      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
};

export default Dashboard;
