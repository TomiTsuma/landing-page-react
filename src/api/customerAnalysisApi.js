// All Customer Analysis dashboard API calls and helpers

export const fetchCustomerAnalysisMetrics = async (company, timeUnits, segment) => {
  // Dummy data fallback
  return {
    uniqueUsers: 1200,
    uniqueCountries: 24,
    uniqueTransactions: 3400,
    customerSegments: 5,
    growthRate: '8%',
  };
};

export const fetchCustomerGrowthChart = async (company, timeUnits) => {
  return {
    xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
    yAxis: { type: 'value' },
    series: [{ type: 'line', data: [200, 220, 250, 230, 240], smooth: true }],
  };
};

export const fetchCustomerSegmentationChart = async (company, segment) => {
  return {
    xAxis: { type: 'category', data: ['Best', 'High ARPU', 'Low ARPU', 'High Repeat', 'Churned'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [300, 200, 100, 150, 50] }],
  };
};

export const fetchRevenueChart = async (company, timeUnits) => {
  return {
    xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
    yAxis: { type: 'value' },
    series: [{ type: 'line', data: [5000, 5200, 5100, 5300, 5400], smooth: true }],
  };
};

export const fetchLocationSessionMapChart = async (company) => {
  return {
    visualMap: { min: 0, max: 1000, show: false },
    series: [{ type: 'heatmap', data: [[0, 0, 500], [1, 1, 800], [2, 2, 300]] }],
    xAxis: { type: 'category', data: ['US', 'UK', 'IN'] },
    yAxis: { type: 'category', data: ['US', 'UK', 'IN'] },
  };
};

export const fetchCustomerSegmentsTable = async (company, segment) => {
  return [
    { name: 'Best Customers', value: 300 },
    { name: 'High ARPU', value: 200 },
    { name: 'Low ARPU', value: 100 },
    { name: 'High Repeat', value: 150 },
    { name: 'Churned', value: 50 },
  ];
};

export const fetchLocationSessionsTable = async (company) => {
  return [
    { city: 'New York', sessions: 120, users: 80 },
    { city: 'London', sessions: 100, users: 70 },
    { city: 'Mumbai', sessions: 90, users: 60 },
  ];
};
