// All Custom Dashboard API calls and helpers

export const fetchCustomDashboardMetrics = async (company, timeUnits, dataCategory) => {
  // Dummy data fallback
  return {
    transactions: 1200,
    sessions: 3400,
    users: 800,
    revenue: '$24,000',
  };
};

export const fetchCustomDashboardChart = async (company, timeUnits, dataCategory) => {
  // Dummy chart data fallback
  if (dataCategory === 'transaction') {
    return {
      xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
      yAxis: { type: 'value' },
      series: [{ type: 'bar', data: [200, 300, 250, 400, 350] }],
    };
  }
  if (dataCategory === 'session') {
    return {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', data: [500, 520, 510, 530, 540], smooth: true }],
    };
  }
  // Default fallback
  return {
    xAxis: { type: 'category', data: ['A', 'B', 'C', 'D', 'E'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [10, 20, 30, 40, 50] }],
  };
};
