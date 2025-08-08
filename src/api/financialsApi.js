// financialsApi.js
// API and helper functions for Financials dashboard

export const abbreviateNumber = (num) => {
  if (num === null || num === undefined || isNaN(num)) return '-';
  const absNum = Math.abs(num);
  if (absNum >= 1e6) return (num / 1e6).toFixed(1) + 'M';
  if (absNum >= 1e3) return (num / 1e3).toFixed(1) + 'K';
  return num.toString();
};

export const fetchRecurringRevenue = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/recurring-revenue?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

export const fetchRevenueGrowth = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/revenue-growth-rate?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

export const fetchTotalProductsSold = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/product-orders?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

export const fetchAnnualRunRate = async (company) => {
  const res = await fetch(`http://localhost:5000/recurring-revenue?time_units=A&company=${company}`);
  return res.json();
};

export const fetchGrowthPeriod = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/growth-period?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

export const fetchTopProductsSold = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/top-products-sold?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

export const fetchMonthlySales = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/sales?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

export const fetchProductRevenueShares = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/product-revenue-shares?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

export const fetchAdCampaigns = async (company) => {
  const res = await fetch(`http://localhost:5000/ads-data?company=${company}`);
  return res.json();
};

export const fetchGrossRevenue = async (company, timeUnits) => {
  const res = await fetch(`http://localhost:5000/gross-revenue?time_units=${timeUnits}&company=${company}`);
  return res.json();
};

// Add more API functions for other cards as needed
