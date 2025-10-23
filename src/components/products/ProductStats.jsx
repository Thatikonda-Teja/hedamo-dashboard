import { Download } from 'lucide-react';

const ProductStats = ({ total, filtered }) => (
  <div className="bg-white rounded-lg border border-gray-200 p-4">
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600">
        Showing <span className="font-semibold">{filtered}</span> of{' '}
        <span className="font-semibold">{total}</span> products
      </span>
      <button className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50">
        <Download className="w-4 h-4" />
        Export
      </button>
    </div>
  </div>
);

export default ProductStats;
