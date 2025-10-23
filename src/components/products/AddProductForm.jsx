import { useState } from "react";
import { X, CheckCircle } from "lucide-react";
import ScoreGauge from "../charts/ScoreGauge";
import { useProducts } from "../../context/ProductContext";
import React from "react";

const AddProductForm = ({ onClose, onSubmit }) => {
  const { products, addProduct } = useProducts(); // get all products for continuous ID
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    ingredients: '',
    certifications: '',
  });
  const [aiResponse, setAiResponse] = useState(null);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = () => {
    const mockAiResponse = {
      score: Math.floor(Math.random() * 40) + 60,
      explanation: "Initial analysis complete. Product submitted for review.",
      suggestions: [
        "Add detailed sourcing information",
        "Upload supporting documentation",
        "Complete certification verification",
      ],
      flags: [],
    };

    setAiResponse(mockAiResponse);

    setTimeout(() => {
      // Calculate next continuous ID
      const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;

      // Format date as YYYY-MM-DD
      const formattedDate = new Date().toISOString().split("T")[0];

      const newProduct = {
        id: maxId + 1, // continuous ID
        ...formData,
        ...mockAiResponse,
        ingredients: formData.ingredients.split("\n").filter(i => i.trim()),
        certifications: formData.certifications.split("\n").filter(i => i.trim()),
        sales: 0,
        date: formattedDate, // formatted date
        status: "active",
      };

      addProduct(newProduct);
      onClose();
      if (onSubmit) onSubmit(newProduct);
    }, 2000);
  };

  const steps = [
    { num: 1, title: 'Basic Info' },
    { num: 2, title: 'Ingredients' },
    { num: 3, title: 'Certifications' },
    { num: 4, title: 'Review' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Blurred Background Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md transition-all duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10">
        {/* Sticky Header */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-sm border-b px-6 py-4 rounded-t-2xl">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-between">
            {steps.map((s, idx) => (
              <React.Fragment key={s.num}>
                <div className="flex flex-col items-center flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s.num ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>{s.num}</div>
                  <span className="text-xs mt-1 text-gray-600">{s.title}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`h-1 flex-1 mx-2 ${step > s.num ? 'bg-blue-600' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Steps */}
        <div className="p-6 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter product name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select category</option>
                  <option value="Beverages">Beverages</option>
                  <option value="Food">Food</option>
                  <option value="Bakery">Bakery</option>
                  <option value="Dairy">Dairy</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stock Quantity</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ingredients</label>
              <textarea
                value={formData.ingredients}
                onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="8"
                placeholder="List ingredients (one per line)"
              />
            </div>
          )}

          {step === 3 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Certifications</label>
              <textarea
                value={formData.certifications}
                onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="8"
                placeholder="List certifications (one per line)"
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              {!aiResponse ? (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Product Summary</h3>
                  <dl className="space-y-2">
                    <div className="flex justify-between"><dt className="text-sm text-gray-500">Name</dt><dd className="font-medium">{formData.name}</dd></div>
                    <div className="flex justify-between"><dt className="text-sm text-gray-500">Category</dt><dd className="font-medium">{formData.category}</dd></div>
                    <div className="flex justify-between"><dt className="text-sm text-gray-500">Price</dt><dd className="font-medium">${formData.price}</dd></div>
                    <div className="flex justify-between"><dt className="text-sm text-gray-500">Stock</dt><dd className="font-medium">{formData.stock} units</dd></div>
                    <div className="flex justify-between"><dt className="text-sm text-gray-500">Ingredients</dt><dd className="font-medium">{formData.ingredients.split('\n').filter(i => i).length} items</dd></div>
                    <div className="flex justify-between"><dt className="text-sm text-gray-500">Certifications</dt><dd className="font-medium">{formData.certifications.split('\n').filter(i => i).length} items</dd></div>
                  </dl>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="mb-6"><ScoreGauge score={aiResponse.score} size={140} /></div>
                  <div className="bg-green-50 rounded-lg p-4 mb-4"><p className="text-green-800">{aiResponse.explanation}</p></div>
                  <div className="space-y-2">
                    {aiResponse.suggestions.map((s, idx) => (
                      <div key={idx} className="text-sm text-gray-600 text-left bg-gray-50 p-3 rounded flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />{s}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>



        <div className="border-t px-6 py-4 flex justify-between bg-gray-50">
          <button
            onClick={step === 1 ? onClose : handleBack}
            className="px-4 py-2 text-gray-700 hover:text-gray-900"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          <button
            onClick={step === 4 ? handleSubmit : handleNext}
            disabled={aiResponse !== null}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {step === 4 ? (aiResponse ? 'Processing...' : 'Submit') : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddProductForm;