// Share Dividend AI - Dividend Calculator Module

import { stocksData } from './data.js';

export function calculateDividendPayout(ticker, inputValue, inputType = 'shares') {
  let stock = stocksData.find(s => s.ticker === ticker);
  
  // If not found, use a default mock stock or fallback
  if (!stock) {
    stock = {
      price: 100,
      dividendPerShare: 5,
      yield: 5
    };
  }

  let shares = 0;
  let totalInvested = 0;

  if (inputType === 'shares') {
    shares = parseInt(inputValue) || 0;
    totalInvested = shares * stock.price;
  } else {
    totalInvested = parseFloat(inputValue) || 0;
    shares = Math.floor(totalInvested / stock.price);
    // Recalculate precise total invested based on integer shares
    totalInvested = shares * stock.price;
  }

  const grossDividend = shares * stock.dividendPerShare;
  
  // Under Indian Income Tax rules, TDS is 10% if dividend paid from a single company exceeds ₹5,000.
  let tds = 0;
  if (grossDividend > 5000) {
    tds = grossDividend * 0.10;
  }
  
  const netDividend = grossDividend - tds;
  const actualYield = totalInvested > 0 ? (grossDividend / totalInvested) * 100 : 0;

  return {
    shares,
    totalInvested,
    grossDividend,
    tds,
    netDividend,
    actualYield,
    stockPrice: stock.price,
    dividendPerShare: stock.dividendPerShare
  };
}
