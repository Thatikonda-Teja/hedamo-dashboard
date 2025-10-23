import { Plus } from 'lucide-react';

const ProductHeader = ({ onAddProduct }) => (
  <div className="flex items-center justify-between">
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Products</h1>
      <p className="text-gray-500 mt-1">
        Manage your product catalog and transparency scores
      </p>
    </div>
    <button
      onClick={onAddProduct}
      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      <Plus className="w-5 h-5" />
      <span className="font-medium">Add Product</span>
    </button>
  </div>
);

export default ProductHeader;
