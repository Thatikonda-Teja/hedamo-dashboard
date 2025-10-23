import { useMemo } from "react";
import AnimatedMetricCard from "../components/charts/AnimatedMetricCard";
import AnimatedProgressBar from "../components/charts/AnimatedProgressBar";
import ChartCard from "../components/charts/ChartCard";
import ActivityItem from "../components/charts/ActivityItem";
import {
  BarChart3, Package, DollarSign, AlertTriangle, TrendingUp,
  Activity, Percent, Bell, Award
} from 'lucide-react';
import analyticsData from '../data/analyticsData';
import { useProducts } from "../context/ProductContext";

const AnalyticsPage = () => {
  const { products } = useProducts();
  const safeProducts = Array.isArray(products) ? products : [];

  // Compute key stats
  const stats = useMemo(() => {
    const totalProducts = safeProducts.length;
    const sumScores = safeProducts.reduce((sum, p) => sum + (p.score || 0), 0);
    const avgScore = totalProducts > 0 ? Math.round(sumScores / totalProducts) : 0;
    const activeProducts = safeProducts.filter(p => p.status === 'active').length;
    const totalFlags = safeProducts.reduce((sum, p) => sum + ((Array.isArray(p.flags) ? p.flags.length : 0)), 0);
    const totalRevenue = safeProducts.reduce((sum, p) => sum + ((p.price || 0) * (p.sales || 0)), 0);
    return { avgScore, activeProducts, totalProducts, totalFlags, totalRevenue };
  }, [safeProducts]);

  const totalDistributionCount = (analyticsData.scoreDistribution || []).reduce(
    (sum, item) => sum + (item.count || 0),
    0
  );

  return (
    <div className="p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-gray-500">
          Comprehensive insights into product transparency metrics
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <AnimatedMetricCard
          title="Average Score"
          value={stats.avgScore}
          icon={BarChart3}
          gradient="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700"
          trend={{ direction: 'up', value: '12% this month' }}
          delay={0}
        />
        <AnimatedMetricCard
          title="Total Products"
          value={stats.totalProducts}
          subtitle={`${stats.activeProducts} active`}
          icon={Package}
          gradient="bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700"
          delay={100}
        />
        <AnimatedMetricCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toFixed(2)}`}
          icon={DollarSign}
          gradient="bg-gradient-to-br from-green-500 via-green-600 to-green-700"
          trend={{ direction: 'up', value: '8% this month' }}
          delay={200}
        />
        <AnimatedMetricCard
          title="Risk Flags"
          value={stats.totalFlags}
          subtitle="Requires attention"
          icon={AlertTriangle}
          gradient="bg-gradient-to-br from-red-500 via-red-600 to-red-700"
          delay={300}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <ChartCard title="Transparency Score Trend" icon={TrendingUp}>
          <div className="space-y-3">
            {analyticsData.monthlyScores.map((item, idx) => (
              <AnimatedProgressBar
                key={item.month || idx}
                label={item.month}
                value={item.score || 0}
                color="bg-gradient-to-r from-blue-500 to-blue-600"
                delay={idx * 100}
              />
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Category Performance" icon={Activity}>
          <div className="space-y-4">
            {analyticsData.categoryBreakdown.map((item, idx) => (
              <div key={item.category} className="pb-4 border-b border-gray-100 last:border-0">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-900">{item.category}</span>
                  <span className="text-sm text-gray-500">{item.count} products</span>
                </div>
                <AnimatedProgressBar
                  label=""
                  value={item.avgScore || 0}
                  color={
                    item.avgScore >= 80
                      ? 'bg-gradient-to-r from-green-500 to-green-600'
                      : item.avgScore >= 60
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                        : 'bg-gradient-to-r from-red-500 to-red-600'
                  }
                  delay={idx * 150}
                />
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <ChartCard title="Score Distribution" icon={Percent}>
          <div className="space-y-3">
            {analyticsData.scoreDistribution.map((item, idx) => {
              const widthPercent = totalDistributionCount > 0 ? (item.count / totalDistributionCount) * 100 : 0;
              return (
                <div key={item.range} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-600 w-16">{item.range}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-10 relative overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full flex items-center justify-end pr-3 transition-all duration-1000 ease-out"
                      style={{ width: `${widthPercent}%`, transitionDelay: `${idx * 100}ms` }}
                    >
                      {item.count > 0 && <span className="text-white text-sm font-bold">{item.count}</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ChartCard>

        <ChartCard title="Recent Activity" icon={Bell} className="lg:col-span-2">
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {analyticsData.recentActivity.map((activity, idx) => (
              <ActivityItem
                key={activity.id}
                action={activity.action}
                product={activity.product}
                date={activity.date}
                score={activity.score}
                delay={idx * 100}
              />
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Top Performing Products */}
      <ChartCard title="Top Performing Products" icon={Award}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Rank</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Product</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Category</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Score</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Sales</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {safeProducts
                .sort((a, b) => (b.score || 0) - (a.score || 0))
                .slice(0, 100)
                .map((product, idx) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx === 0
                            ? 'bg-yellow-100 text-yellow-700'
                            : idx === 1
                              ? 'bg-gray-100 text-gray-700'
                              : idx === 2
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-blue-50 text-blue-700'
                          }`}
                      >
                        {idx + 1}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium text-gray-900">{product.name}</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-green-500">
                      {product.score || 0}
                    </td>
                    <td className="py-4 px-4 text-gray-700">{product.sales || 0}</td>
                    <td className="py-4 px-4 font-semibold text-gray-900">
                      ${((product.price || 0) * (product.sales || 0)).toFixed(2)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
};

export default AnalyticsPage;
