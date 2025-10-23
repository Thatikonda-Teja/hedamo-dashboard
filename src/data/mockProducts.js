const mockProducts = [
  {
    id: 1,
    name: "Organic Herbal Tea",
    category: "Beverages",
    score: 72,
    status: "active",
    date: "2024-10-15",
    explanation: "Moderate transparency. Missing sourcing details for 2 ingredients.",
    suggestions: [
      "Add sourcing details for green tea leaves",
      "Include certification ID for 'organic' claim",
      "Clarify packaging recyclability"
    ],
    flags: [
      { text: "Incomplete sourcing", severity: "medium" },
      { text: "Unverified organic claim", severity: "high" }
    ],
    ingredients: ["Green Tea", "Chamomile", "Peppermint"],
    certifications: ["Organic", "Fair Trade"],
    price: 12.99,
    stock: 450,
    sales: 1200
  },
  {
    id: 2,
    name: "Premium Olive Oil",
    category: "Food",
    score: 89,
    status: "active",
    date: "2024-10-12",
    explanation: "Excellent transparency with comprehensive sourcing information.",
    suggestions: [
      "Add harvest date information",
      "Include sustainability metrics"
    ],
    flags: [],
    ingredients: ["Extra Virgin Olive Oil"],
    certifications: ["PDO", "Organic", "Carbon Neutral"],
    price: 24.99,
    stock: 320,
    sales: 890
  },
  {
    id: 3,
    name: "Artisan Honey",
    category: "Food",
    score: 45,
    status: "pending",
    date: "2024-10-18",
    explanation: "Low transparency score. Multiple verification issues detected.",
    suggestions: [
      "Provide complete apiary location details",
      "Add pollen analysis report",
      "Verify organic certification",
      "Include traceability documentation"
    ],
    flags: [
      { text: "Missing origin data", severity: "high" },
      { text: "No lab testing results", severity: "high" },
      { text: "Incomplete certification", severity: "medium" }
    ],
    ingredients: ["Raw Honey"],
    certifications: [],
    price: 18.99,
    stock: 180,
    sales: 340
  },
  {
    id: 4,
    name: "Coconut Water",
    category: "Beverages",
    score: 94,
    status: "active",
    date: "2024-10-10",
    explanation: "Outstanding transparency with full traceability and verification.",
    suggestions: [
      "Consider adding carbon footprint data"
    ],
    flags: [],
    ingredients: ["Coconut Water", "Vitamin C"],
    certifications: ["Organic", "Non-GMO", "Rainforest Alliance"],
    price: 3.99,
    stock: 890,
    sales: 2340
  },
  {
    id: 5,
    name: "Whole Grain Bread",
    category: "Bakery",
    score: 68,
    status: "active",
    date: "2024-10-14",
    explanation: "Good transparency but some supply chain gaps.",
    suggestions: [
      "Add mill certification details",
      "Specify wheat variety and origin",
      "Include nutritional testing results"
    ],
    flags: [
      { text: "Partial supply chain visibility", severity: "low" }
    ],
    ingredients: ["Whole Wheat Flour", "Water", "Yeast", "Salt"],
    certifications: ["Non-GMO"],
    price: 5.99,
    stock: 560,
    sales: 1680
  }
];
export default mockProducts;