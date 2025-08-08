// All Credit Risk dashboard API calls and helpers

export const fetchCreditRiskMetrics = async () => {
  // Dummy data fallback
  return {
    avgScore: 620,
    fraudRate: '0.8%',
    precision: '97%',
    avgLoss: '$1,200',
  };
};

export const fetchRiskScoreChart = async () => {
  return {
    tooltip: {},
    xAxis: { type: 'category', data: ['300-400','400-500','500-600','600-700','700-800','800-900'] },
    yAxis: { type: 'value', name: 'Customers' },
    series: [{ type: 'bar', data: [50, 120, 300, 500, 200, 30], itemStyle: { color: '#3498db' } }],
  };
};

export const fetchFraudVsLegitChart = async () => {
  return {
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{ type: 'pie', radius: '60%', data: [ { value: 98, name: 'Legitimate' }, { value: 2, name: 'Fraudulent' } ], emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' } } }],
  };
};

export const fetchFraudTrendChart = async () => {
  return {
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['Jan','Feb','Mar','Apr','May','Jun'] },
    yAxis: { type: 'value', name: 'Fraud Rate (%)' },
    series: [{ type: 'line', data: [0.7, 0.8, 0.6, 0.9, 0.8, 0.7], smooth: true, itemStyle: { color: '#e74c3c' } }],
  };
};

export const fetchRiskFactorsChart = async () => {
  return {
    tooltip: {},
    xAxis: { type: 'category', data: ['Late Payment','High Utilization','New Credit','Short History','Many Inquiries'] },
    yAxis: { type: 'value', name: 'Impact Score' },
    series: [{ type: 'bar', data: [80, 65, 50, 40, 30], itemStyle: { color: '#f1c40f' } }],
  };
};

export const fetchAnomalyRegionChart = async () => {
  return {
    tooltip: {},
    xAxis: { type: 'category', data: ['North','South','East','West'] },
    yAxis: { type: 'value', name: 'Anomalies' },
    series: [{ type: 'bar', data: [12, 8, 15, 5], itemStyle: { color: '#8e44ad' } }],
  };
};

export const fetchBehaviorPatternChart = async () => {
  return {
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['W1','W2','W3','W4','W5','W6'] },
    yAxis: { type: 'value', name: 'Behavior Score' },
    series: [{ type: 'line', data: [70, 72, 68, 75, 73, 74], smooth: true, itemStyle: { color: '#27ae60' } }],
  };
};

export const fetchSentimentChart = async () => {
  return {
    tooltip: { trigger: 'item' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{ type: 'pie', radius: '60%', data: [ { value: 60, name: 'Positive' }, { value: 30, name: 'Neutral' }, { value: 10, name: 'Negative' } ] }],
  };
};

export const fetchApprovalRateChart = async () => {
  return {
    tooltip: { trigger: 'axis' },
    legend: { data: ['Approved','Rejected'] },
    xAxis: { type: 'category', data: ['Low','Medium','High'] },
    yAxis: { type: 'value', name: 'Applications' },
    series: [
      { name: 'Approved', type: 'bar', stack: 'total', data: [120, 80, 30], itemStyle: { color: '#2ecc71' } },
      { name: 'Rejected', type: 'bar', stack: 'total', data: [10, 30, 50], itemStyle: { color: '#e74c3c' } }
    ],
  };
};

export const fetchLossTrendChart = async () => {
  return {
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['Jan','Feb','Mar','Apr','May','Jun'] },
    yAxis: { type: 'value', name: 'Avg. Loss ($)' },
    series: [{ type: 'line', data: [1100, 1200, 1150, 1300, 1250, 1200], smooth: true, itemStyle: { color: '#e67e22' } }],
  };
};

export const fetchModelMetricsChart = async () => {
  return {
    tooltip: { trigger: 'axis' },
    legend: { data: ['Accuracy','Precision','Recall'] },
    xAxis: { type: 'category', data: ['Model'] },
    yAxis: { type: 'value', min: 0, max: 100, name: '%' },
    series: [
      { name: 'Accuracy', type: 'bar', data: [96], itemStyle: { color: '#2980b9' } },
      { name: 'Precision', type: 'bar', data: [97], itemStyle: { color: '#27ae60' } },
      { name: 'Recall', type: 'bar', data: [95], itemStyle: { color: '#e74c3c' } }
    ],
  };
};
