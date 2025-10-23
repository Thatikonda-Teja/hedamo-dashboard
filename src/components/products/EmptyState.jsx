import { Package } from 'lucide-react';

const EmptyState = ({ onClear }) => (
  <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
    <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
    <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
    <p className="text-gray-500 mb-4">Try adjusting your search or filters</p>
    <button
      onClick={onClear}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
      Clear Filters
    </button>
  </div>
);

export default EmptyState;
