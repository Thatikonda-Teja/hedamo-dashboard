const analyticsData = {
  monthlyScores: [
    { month: 'May', score: 68 },
    { month: 'Jun', score: 71 },
    { month: 'Jul', score: 69 },
    { month: 'Aug', score: 74 },
    { month: 'Sep', score: 76 },
    { month: 'Oct', score: 73 }
  ],
  categoryBreakdown: [
    { category: 'Beverages', count: 2, avgScore: 83 },
    { category: 'Food', count: 2, avgScore: 67 },
    { category: 'Bakery', count: 1, avgScore: 68 }
  ],
  scoreDistribution: [
    { range: '0-20', count: 0 },
    { range: '21-40', count: 0 },
    { range: '41-60', count: 1 },
    { range: '61-80', count: 2 },
    { range: '81-100', count: 2 }
  ],
  recentActivity: [
    { id: 1, action: 'Product Added', product: 'Artisan Honey', date: '2024-10-18', score: 45 },
    { id: 2, action: 'Score Updated', product: 'Organic Herbal Tea', date: '2024-10-15', score: 72 },
    { id: 3, action: 'Product Added', product: 'Whole Grain Bread', date: '2024-10-14', score: 68 },
    { id: 4, action: 'Score Updated', product: 'Premium Olive Oil', date: '2024-10-12', score: 89 }
  ]
};
export default  analyticsData;