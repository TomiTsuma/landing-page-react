// All Dynamic Pricing dashboard API calls and helpers

export const fetchDynamicPricingMetrics = async () => {
  // Dummy data fallback
  return {
    revenueUplift: '+12.5%',
    priceChangeFrequency: '3.2x/week',
    avgPrice: '$24.50',
    elasticity: '1.8',
  };
};

export const fetchRevenueUpliftTrendChart = async () => {
  return {
    xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
    yAxis: { type: 'value' },
    series: [{ type: 'line', data: [10, 12, 13, 15, 14], smooth: true }],
  };
};

export const fetchPriceChangeDistributionChart = async () => {
  return {
    xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [2, 3, 4, 3, 2, 1, 2] }],
  };
};
