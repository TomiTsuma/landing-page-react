// All SaaS dashboard API calls and helpers

export const fetchSaasMetrics = async () => {
  // Example endpoint, replace with real one
  try {
    const res = await fetch('http://localhost:5000/saas-metrics');
    return await res.json();
  } catch (e) {
    throw e;
  }
};

export const fetchSaasChart1 = async () => {
  try {
    const res = await fetch('http://localhost:5000/saas-chart1');
    return await res.json();
  } catch (e) {
    throw e;
  }
};

export const fetchSaasChart2 = async () => {
  try {
    const res = await fetch('http://localhost:5000/saas-chart2');
    return await res.json();
  } catch (e) {
    throw e;
  }
};

export const fetchUsersMetric = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/users?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return { value: '2,000', growth: '+5%' };
  }
};

export const fetchSessionsMetric = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/sessions?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return { value: '5,000', growth: '+3%' };
  }
};

export const fetchBounceRateMetric = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/bounce-rate?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return { value: '42%', growth: '-1%' };
  }
};

export const fetchSessionDurationMetric = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/session-duration?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return { value: '3m 20s', growth: '+2%' };
  }
};

export const fetchClickThroughRateMetric = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/click-through-rate?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return { value: '8%', growth: '+0.5%' };
  }
};

export const fetchUsersChart = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/users-chart?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', data: [200, 220, 250, 230, 240, 260, 270], smooth: true }],
    };
  }
};

export const fetchSessionsChart = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/sessions-chart?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', data: [500, 520, 510, 530, 540, 550, 560], smooth: true }],
    };
  }
};

export const fetchBounceRateChart = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/bounce-rate-chart?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', data: [40, 42, 41, 43, 44, 42, 41], smooth: true }],
    };
  }
};

export const fetchSessionDurationChart = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/session-duration-chart?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', data: [180, 200, 190, 210, 220, 230, 240], smooth: true }],
    };
  }
};

export const fetchClickThroughRateChart = async (timeRange) => {
  try {
    const res = await fetch(`http://localhost:5000/click-through-rate-chart?time_units=${timeRange}`);
    return await res.json();
  } catch (e) {
    return {
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      yAxis: { type: 'value' },
      series: [{ type: 'line', data: [7, 8, 8.5, 8, 8.2, 8.4, 8.6], smooth: true }],
    };
  }
};

export const fetchDeviceSessionsChart = async (timeRange) => {
  try {
    // Replace with real API call
    return {
      tooltip: { trigger: 'item' },
      legend: { data: ['Desktop', 'Mobile', 'Tablet'] },
      series: [{
        type: 'pie',
        radius: ['65%', '100%'],
        data: [
          { value: 60, name: 'Desktop' },
          { value: 30, name: 'Mobile' },
          { value: 10, name: 'Tablet' },
        ],
      }],
    };
  } catch (e) {
    return null;
  }
};

export const fetchUsersByCountryHeatmap = async (timeRange) => {
  try {
    // Replace with real API call
    return {
      visualMap: { min: 0, max: 1000, show: false },
      series: [{
        type: 'heatmap',
        data: [
          [0, 0, 500], [1, 1, 800], [2, 2, 300],
        ],
      }],
      xAxis: { type: 'category', data: ['US', 'UK', 'IN'] },
      yAxis: { type: 'category', data: ['US', 'UK', 'IN'] },
    };
  } catch (e) {
    return null;
  }
};

export const fetchUsersByCountryBar = async (timeRange) => {
  try {
    // Replace with real API call
    return {
      xAxis: { type: 'category', data: ['US', 'UK', 'IN'] },
      yAxis: { type: 'value' },
      series: [{ type: 'bar', data: [500, 800, 300] }],
    };
  } catch (e) {
    return null;
  }
};

export const fetchRealTimeUsersChart = async (timeRange) => {
  try {
    // Replace with real API call
    return {
      xAxis: { type: 'category', data: ['10:00', '10:05', '10:10', '10:15'] },
      yAxis: { type: 'value' },
      series: [{ type: 'bar', data: [20, 25, 22, 30] }],
    };
  } catch (e) {
    return null;
  }
};

export const fetchActivePages = async (timeRange) => {
  try {
    // Replace with real API call
    return [
      { name: '/home', count: 120 },
      { name: '/pricing', count: 80 },
      { name: '/dashboard', count: 60 },
    ];
  } catch (e) {
    return [];
  }
};

export const fetchPageVisits = async (timeRange) => {
  try {
    // Replace with real API call
    return [
      { page: '/home', views: 300, avgTime: '2m' },
      { page: '/pricing', views: 200, avgTime: '1m 30s' },
      { page: '/dashboard', views: 150, avgTime: '3m' },
    ];
  } catch (e) {
    return [];
  }
};
