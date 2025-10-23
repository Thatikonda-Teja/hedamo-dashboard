import ProductCard from "../products/ProductCard";

const ProductGrid = ({ filteredProducts, setSelectedProduct }) => (
  <div className="grid grid-cols-1 gap-4 w-full">
    {filteredProducts.map((product) => (
      <div
        key={product.id}
        className="w-full"
        onClick={() => setSelectedProduct(product)}
      >
        <ProductCard product={product} />
      </div>
    ))}
  </div>
);

export default ProductGrid;
