// Share Dividend AI - AI Simulated Assistant Module

import { stocksData, dividendGuide } from './data.js';

export function getAIResponse(userMessage) {
  const query = userMessage.toLowerCase().trim();
  
  // Welcome/Greetings
  if (query.match(/^(hello|hi|hey|greetings|hola|good morning|good afternoon)/)) {
    return {
      text: "Hello! I am your **Share Dividend AI** assistant. Ask me anything about BSE/NSE stock dividends! For example:\n- *'What is the highest yielding stock?'*\n- *'Tell me about Vedanta dividend.'*\n- *'What is ex-dividend date?'*\n- *'Which stock has upcoming dividends?'*",
      suggestions: ["Highest Yield Stocks", "Explain Ex-Dividend Date", "Upcoming Dividends", "How is TDS calculated?"]
    };
  }

  // Highest yield search
  if (query.includes("highest yield") || query.includes("top yield") || query.includes("best yield") || query.includes("maximum yield")) {
    const sorted = [...stocksData].sort((a, b) => b.yield - a.yield).slice(0, 3);
    let responseText = "Here are the top 3 highest dividend yielding stocks in our tracker:\n\n";
    sorted.forEach((stock, idx) => {
      responseText += `${idx + 1}. **${stock.name} (${stock.ticker})**\n`;
      responseText += `   • **Dividend Yield:** ${stock.yield}%\n`;
      responseText += `   • **Current Price:** ₹${stock.price.toFixed(2)}\n`;
      responseText += `   • **Upcoming Dividend:** ₹${stock.dividendPerShare.toFixed(2)} (Ex-Date: ${stock.exDate})\n\n`;
    });
    responseText += "💡 *Note: High yields can sometimes indicate distressed stock prices. Always verify the company's financial health (P/E, growth rate) before investing.*";
    return {
      text: responseText,
      suggestions: ["Vedanta Dividend", "Coal India Dividend", "What is dividend payout ratio?"]
    };
  }

  // Upcoming dividends
  if (query.includes("upcoming") || query.includes("next dividend") || query.includes("calendar") || query.includes("dates")) {
    const sorted = [...stocksData].sort((a, b) => new Date(a.exDate) - new Date(b.exDate)).slice(0, 4);
    let responseText = "Here are the next 4 upcoming stock dividends chronologically:\n\n";
    sorted.forEach(stock => {
      responseText += `• **${stock.ticker}** (${stock.name})\n`;
      responseText += `  - **Dividend:** ₹${stock.dividendPerShare.toFixed(2)} per share\n`;
      responseText += `  - **Ex-Dividend Date:** ${stock.exDate}\n`;
      responseText += `  - **Last Date to Buy:** ${getLastDateToBuy(stock.exDate)}\n\n`;
    });
    return {
      text: responseText,
      suggestions: ["How does record date work?", "ITC Dividend", "Calculate my payouts"]
    };
  }

  // Tax/TDS query
  if (query.includes("tds") || query.includes("tax") || query.includes("taxation")) {
    const tdsTerm = dividendGuide.keyTerms.find(t => t.term.includes("TDS"));
    return {
      text: `**Tax Deducted at Source (TDS) on Dividends in India:**\n\n${tdsTerm ? tdsTerm.definition : "Dividends are taxable in the hands of investors at their respective slab rates. A TDS of 10% is applicable on dividends paid to resident individuals if the total dividend paid by a company exceeds ₹5,000 in a financial year."}\n\nAdditionally, if you don't submit Form 15G/15H (for eligible low-income taxpayers), the company will deduct TDS automatically. Non-resident individuals (NRIs) face a 20% TDS (subject to tax treaties).`,
      suggestions: ["What is Dividend Yield?", "Top Yield Stocks"]
    };
  }

  // Specific stock search
  for (const stock of stocksData) {
    const tickerMatch = query.includes(stock.ticker.toLowerCase());
    const nameMatch = query.includes(stock.name.toLowerCase().split(" ")[0]); // match first word (e.g. "vedanta")
    
    if (tickerMatch || nameMatch) {
      let responseText = `### 📊 Stock Analysis: **${stock.name} (${stock.ticker})**\n\n`;
      responseText += `• **Current Price:** ₹${stock.price.toFixed(2)}\n`;
      responseText += `• **Dividend Yield:** **${stock.yield}%** (High Yield Zone 🔥)\n`;
      responseText += `• **Upcoming Dividend:** ₹${stock.dividendPerShare.toFixed(2)} per share\n`;
      responseText += `• **Key Schedule:**\n`;
      responseText += `  - *Last Date to Buy:* **${getLastDateToBuy(stock.exDate)}** (Crucial!)\n`;
      responseText += `  - *Ex-Dividend Date:* ${stock.exDate}\n`;
      responseText += `  - *Expected Payment:* ${stock.paymentDate}\n`;
      responseText += `• **Financial Parameters:**\n`;
      responseText += `  - *P/E Ratio:* ${stock.peRatio} (Sector Avg is typically 15-25)\n`;
      responseText += `  - *Market Cap:* ₹${(stock.marketCapCr / 1000).toFixed(1)}k Cr\n`;
      responseText += `  - *Payout Ratio:* ${stock.payoutRatio}% (${stock.payoutRatio > 75 ? "Aggressive payout, less cash retained" : "Healthy balance between payout and growth"})\n`;
      responseText += `  - *5-Year Div Growth Rate:* ${stock.growthRate5Yr}% per annum\n\n`;
      
      const historyStr = stock.history.map(h => `${h.year}: ₹${h.dividend.toFixed(2)}`).join(" | ");
      responseText += `📈 **Dividend History:** ${historyStr}\n\n`;
      
      if (stock.yield > 6) {
        responseText += `💡 **AI Recommendation:** *${stock.ticker} offers a very attractive yield, typical of cash-rich companies. However, watch for cyclical trends. Maintain portfolio diversification rather than over-allocating.*`;
      } else {
        responseText += `💡 **AI Recommendation:** *${stock.ticker} focuses on a balanced mix of capital appreciation and steady dividend increases (5-Yr Growth: ${stock.growthRate5Yr}%). Ideal for dividend growth investors.*`;
      }

      return {
        text: responseText,
        suggestions: ["Calculate my payouts", "Upcoming Dividends", "Explain Dividend Yield"]
      };
    }
  }

  // Check general terms
  for (const termObj of dividendGuide.keyTerms) {
    if (query.includes(termObj.term.toLowerCase()) || (termObj.term === "Ex-Dividend Date" && query.includes("ex-date")) || (termObj.term === "Last Date to Buy" && query.includes("when to buy"))) {
      return {
        text: `### 📖 Definition: **${termObj.term}**\n\n${termObj.definition}`,
        suggestions: ["Explain Ex-Dividend Date", "Highest Yield Stocks", "Upcoming Dividends"]
      };
    }
  }

  // Strategy questions
  if (query.includes("strategy") || query.includes("invest") || query.includes("plan") || query.includes("tips")) {
    let responseText = `Here are some proven dividend investing strategies to consider:\n\n`;
    dividendGuide.strategies.forEach((strat, idx) => {
      responseText += `### ${idx + 1}. ${strat.title}\n${strat.desc}\n\n`;
    });
    return {
      text: responseText,
      suggestions: ["Highest Yield Stocks", "TCS Dividend", "Explain TDS"]
    };
  }

  // Default fallback
  return {
    text: "I'm not sure I understood that specific query. You can ask me about particular stocks (e.g., 'ITC', 'Vedanta'), general concepts (e.g., 'payout ratio', 'ex-dividend date'), or for lists like 'highest yield' and 'upcoming dividends'!",
    suggestions: ["Highest Yield Stocks", "Upcoming Dividends", "Vedanta Dividend", "What is Ex-Dividend Date?"]
  };
}

// Reuse helper locally to keep logic intact
function getLastDateToBuy(exDateString) {
  const exDate = new Date(exDateString);
  const buyDate = new Date(exDate);
  buyDate.setDate(exDate.getDate() - 1);
  const day = buyDate.getDay();
  if (day === 0) buyDate.setDate(buyDate.getDate() - 2);
  else if (day === 6) buyDate.setDate(buyDate.getDate() - 1);
  return buyDate.toISOString().split('T')[0];
}
