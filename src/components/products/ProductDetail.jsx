import {
  X, Package, TrendingUp, Target, Calendar, Info,
  CheckCircle, AlertTriangle, Leaf, Award, Trash2
} from "lucide-react";
import ScoreGauge from "../charts/ScoreGauge";
import { useProducts } from "../../context/ProductContext"; // ✅ import context
import React from "react";

const ProductDetail = ({ product, onClose }) => {
  const { deleteProduct } = useProducts(); // ✅ get delete function from context

  const getSeverityColor = (severity) => {
    if (severity === "high") return "bg-red-100 text-red-800 border-red-300";
    if (severity === "medium") return "bg-yellow-100 text-yellow-800 border-yellow-300";
    return "bg-blue-100 text-blue-800 border-blue-300";
  };

  const ingredients = Array.isArray(product.ingredients) ? product.ingredients : [];
  const certifications = Array.isArray(product.certifications) ? product.certifications : [];
  const suggestions = Array.isArray(product.suggestions) ? product.suggestions : [];
  const flags = Array.isArray(product.flags) ? product.flags : [];

  // ✅ Delete handler
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(product.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Blurred Background Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md transition-all duration-300"
        onClick={onClose}
      ></div>

      {/* Dialog Container */}
      <div className="relative bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10">
        {/* Header */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{product.category}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDelete}
              className="px-3 py-1 bg-red-600 text-white rounded-lg flex items-center gap-1 hover:bg-red-700 transition"
            >
              <Trash2 className="w-4 h-4" /> Delete
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Top Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-sm">
              <ScoreGauge score={product.score} size={140} />
              <p className="text-sm text-gray-600 mt-4 text-center">Transparency Score</p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              <StatCard icon={Package} color="text-blue-600" label="Stock Level" value={product.stock} sub="units available" />
              <StatCard icon={TrendingUp} color="text-green-600" label="Total Sales" value={product.sales} sub="↑ 15% this month" />
              <StatCard icon={Target} color="text-purple-600" label="Price" value={`$${product.price}`} sub="per unit" />
              <StatCard icon={Calendar} color="text-orange-600" label="Added Date" value={product.date} sub="product entry" />
            </div>
          </div>

          {/* AI Analysis */}
          <div className="bg-blue-50 rounded-xl p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">AI Analysis</h3>
                <p className="text-blue-800 text-sm">{product.explanation}</p>
              </div>
            </div>
          </div>

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <div>
              <SectionHeader icon={TrendingUp} color="text-green-600" title="Improvement Suggestions" />
              <div className="space-y-2">
                {suggestions.map((suggestion, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-green-50 rounded-lg p-3 shadow-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-700">{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Risk Flags */}
          {flags.length > 0 && (
            <div>
              <SectionHeader icon={AlertTriangle} color="text-red-600" title="Risk Flags" />
              <div className="flex flex-wrap gap-2">
                {flags.map((flag, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-2 rounded-lg text-sm font-medium border ${getSeverityColor(flag.severity)}`}
                  >
                    {flag.text}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Ingredients & Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <SectionHeader icon={Leaf} color="text-green-600" title="Ingredients" />
              <div className="space-y-2">
                {ingredients.map((ingredient, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    {ingredient}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeader icon={Award} color="text-blue-600" title="Certifications" />
              <div className="space-y-2">
                {certifications.length > 0 ? (
                  certifications.map((cert, idx) => (
                    <div key={idx} className="bg-blue-50 rounded-lg p-3 text-sm text-blue-700 font-medium flex items-center gap-2 shadow-sm">
                      <Award className="w-4 h-4" />
                      {cert}
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 italic">No certifications added</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-components
const StatCard = ({ icon: Icon, color, label, value, sub }) => (
  <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
    <div className="flex items-center gap-2 mb-2">
      <Icon className={`w-5 h-5 ${color}`} />
      <span className="text-sm text-gray-500">{label}</span>
    </div>
    <p className="text-2xl font-bold text-gray-900">{value}</p>
    <p className="text-xs text-gray-500 mt-1">{sub}</p>
  </div>
);

const SectionHeader = ({ icon: Icon, color, title }) => (
  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
    <Icon className={`w-5 h-5 ${color}`} />
    {title}
  </h3>
);

export default ProductDetail;
