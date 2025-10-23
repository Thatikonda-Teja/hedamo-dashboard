import { AlertTriangle } from "lucide-react";

const ProductCard = ({ product, onClick }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'bg-green-50 text-green-700 border-green-200';
    if (score >= 60) return 'bg-yellow-50 text-yellow-700 border-yellow-200';
    return 'bg-red-50 text-red-700 border-red-200';
  };

  const getStatusBadge = (status) => {
    if (status === "active")
      return (
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium shadow-sm">
          Active
        </span>
      );
    return (
      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium shadow-sm">
        Pending
      </span>
    );
  };

  return (
    <div
      onClick={() => onClick(product)}
      className="bg-white w-full rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all cursor-pointer duration-300"
    >
      {/* Header Section */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          {product.image_url && (
            <img
              src={product.image_url}
              alt={product.name}
              className="w-16 h-16 rounded-xl object-cover border border-gray-100"
            />
          )}
          <div>
            <h3 className="font-semibold text-gray-900 text-lg leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500">{product.category}</p>
          </div>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-sm font-semibold border ${getScoreColor(
            product.score
          )}`}
        >
          {product.score}
        </div>
      </div>

      {/* Status and Flags */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {getStatusBadge(product.status)}
          {product.flags?.length > 0 && (
            <span className="flex items-center gap-1 text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">
              <AlertTriangle className="w-3.5 h-3.5" />
              {product.flags.length}
            </span>
          )}
        </div>
        <span className="text-xs text-gray-400">{product.date}</span>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 my-3" />

      {/* Product Stats */}
      <div className="grid grid-cols-3 text-center">
        <div>
          <p className="text-xs text-gray-500 mb-1">Price</p>
          <p className="text-base font-semibold text-gray-900">
            ${product.price}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Stock</p>
          <p className="text-base font-semibold text-gray-900">
            {product.stock}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Sales</p>
          <p className="text-base font-semibold text-gray-900">
            {product.sales}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
