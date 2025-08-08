// All Data Sources dashboard API calls and helpers

export const fetchDataSourcesMetrics = async (company, timeUnits) => {
  // Dummy data fallback
  return {
    sources: 8,
    active: 6,
    inactive: 2,
    lastSync: '2025-07-25',
  };
};

export const fetchDataSourcesChart = async (company, timeUnits) => {
  // Dummy chart data fallback
  return {
    xAxis: { type: 'category', data: ['Source A', 'Source B', 'Source C', 'Source D'] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [120, 80, 60, 40] }],
  };
};

export const fetchSyncTrendChart = async (company, timeUnits) => {
  return {
    xAxis: { type: 'category', data: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
    yAxis: { type: 'value' },
    series: [{ type: 'line', data: [5, 6, 7, 8, 9], smooth: true }],
  };
};
