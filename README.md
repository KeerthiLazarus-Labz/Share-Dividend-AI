<p align="center">
  <img src="assets/screenshots/dashboard_dark.png" alt="Share Dividend AI Dashboard" width="100%"/>
</p>

<h1 align="center">💹 Share Dividend AI</h1>
<h3 align="center">Your Intelligent Guide to BSE & NSE Stock Dividends</h3>

<p align="center">
  <img src="https://img.shields.io/badge/Track-Freestyle-blueviolet?style=for-the-badge" alt="Track: Freestyle"/>
  <img src="https://img.shields.io/badge/Markets-BSE%20%26%20NSE-10b981?style=for-the-badge" alt="Markets: BSE & NSE"/>
  <img src="https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JS-f59e0b?style=for-the-badge" alt="Tech Stack"/>
  <img src="https://img.shields.io/badge/AI%20Powered-Dividend%20Assistant-6366f1?style=for-the-badge" alt="AI Powered"/>
  <img src="https://img.shields.io/badge/License-MIT-gray?style=for-the-badge" alt="MIT License"/>
</p>

---

## 📖 About the Project

**Share Dividend AI** is a premium, interactive single-page web application that helps Indian stock market investors **track, analyze, and optimize** their dividend portfolios across **BSE (Bombay Stock Exchange)** and **NSE (National Stock Exchange)**.

Whether you are a first-time investor learning what an "Ex-Dividend Date" means, or a seasoned trader looking for the next high-yield payout — this app has you covered.

### 🎯 What Problem Does It Solve?

Finding accurate, consolidated information about upcoming stock dividends, their key dates (ex-date, last buy date, payment date), yield percentages, and financial parameters requires scouring multiple broker platforms. **Share Dividend AI** aggregates all of this into one beautiful, intelligent dashboard with:

- 🔍 **Real-time search & filters** across stock tickers, sectors, and exchanges
- 📊 **Top % Dividend Yielders** prominently displayed for quick decision-making
- 📅 **Upcoming Dividend Calendar** with countdown timers showing the last date to buy
- 🧮 **Interactive Dividend Calculator** with TDS tax estimation
- 🤖 **AI-powered Chatbot Assistant** for natural language queries about any stock or concept
- 📚 **Educational Guide** explaining key dividend terminology and investment strategies

---

## ✨ Features

| Feature | Description |
|---|---|
| **📊 Dashboard Overview** | Stat widgets showing average yield, tracked stocks count, next upcoming dividend, and TDS tax rules at a glance |
| **🏆 Top Yielding Stocks** | Glassmorphism cards highlighting the top 3 highest dividend-yield stocks across both BSE & NSE |
| **📅 Upcoming Schedule Table** | Full interactive table of all tracked stocks with price, yield %, dividend per share, ex-date, **last date to buy** (with urgency countdown badges), and expected payout date |
| **🔍 Smart Search & Filters** | Search by stock name or ticker, filter by exchange (NSE/BSE) and sector |
| **📈 Stock Detail Modal** | Click any stock to see a detailed breakdown: P/E Ratio, Market Cap, Payout Ratio, 5-Year Growth Rate, all key dates, and a **Chart.js bar graph** of dividend history (2021–2025) |
| **🧮 Dividend Calculator** | Select any stock → input share quantity or investment capital → instantly see gross dividend, TDS deduction, net payout, and a countdown to the eligibility deadline |
| **🤖 AI Assistant Chatbot** | Ask questions like *"What is the highest yielding stock?"*, *"Tell me about ITC dividend"*, *"Explain ex-dividend date"* — get intelligent, formatted responses with quick-reply suggestion chips |
| **📚 Learn & Guide** | Accordion-based glossary of key terms (Ex-Date, Record Date, TDS, Payout Ratio, etc.) plus investment strategy cards and tax guidance for Indian investors |
| **🌗 Dark/Light Theme** | Toggle between a sleek dark mode (default) and a clean light mode — preference saved in localStorage |
| **📱 Responsive Design** | Fully responsive sidebar drawer navigation for mobile & tablet viewports |

---

## 🖼️ Screenshots

### Dashboard — Dark Mode (Default)
<p align="center">
  <img src="assets/screenshots/dashboard_dark.png" alt="Dashboard Dark Mode" width="90%"/>
</p>

### Dividend Income Calculator
<p align="center">
  <img src="assets/screenshots/calculator_view.png" alt="Dividend Calculator" width="90%"/>
</p>

### AI-Powered Dividend Assistant
<p align="center">
  <img src="assets/screenshots/ai_assistant.png" alt="AI Dividend Assistant" width="90%"/>
</p>

### Learn & Guide Section
<p align="center">
  <img src="assets/screenshots/guide_learn.png" alt="Learn and Guide" width="90%"/>
</p>

---

## 🔄 Application Workflow & Architecture

<p align="center">
  <img src="assets/screenshots/workflow_diagram.png" alt="Architecture Workflow" width="85%"/>
</p>

```mermaid
flowchart TD
    A[🌐 index.html — Entry Point] --> B[🎨 css/styles.css]
    A --> C[⚙️ js/app.js — Main Coordinator]
    
    C --> D[📦 js/data.js — Stock Data Module]
    C --> E[🤖 js/ai-assistant.js — AI Chat Engine]
    C --> F[🧮 js/calculator.js — Payout Calculator]
    C --> G[📊 Chart.js CDN — Dividend History Charts]
    
    D --> D1[14 BSE/NSE Stocks<br>Vedanta, Coal India, ITC,<br>TCS, HDFC Bank, Reliance...]
    D --> D2[Key Parameters: Price, P/E,<br>Market Cap, Yield %, Payout Ratio,<br>5-Yr Growth, Dividend History]
    D --> D3[Dividend Dates: Ex-Date,<br>Record Date, Last Buy Date,<br>Payment Date]
    
    E --> E1[Query Parser:<br>Stock lookup, Term definitions,<br>Strategy advice, Yield rankings]
    
    F --> F1[Input: Shares OR Capital<br>Output: Gross Div, TDS 10%,<br>Net Payout, Countdown]
    
    subgraph UI[🖥️ User Interface Panels]
        U1[📊 Dashboard<br>Stats + Top Cards + Table]
        U2[🧮 Calculator<br>Input + Results + Alert]
        U3[🤖 AI Chat<br>Messages + Chips + Input]
        U4[📚 Guide<br>Accordions + Strategies + Tax]
    end
    
    C --> UI
```

### How It Works — Step by Step

1. **User Lands on Dashboard** → Stats widgets auto-calculate average yield across all 14 tracked stocks. Top 3 highest-yield stocks are rendered as interactive glassmorphism cards. The full upcoming dividend schedule table is populated with search, filter, and countdown badges.

2. **Click Any Stock** → A detail modal opens showing financial parameters (P/E, Market Cap, Payout Ratio, 5-Year Growth Rate), all critical dividend dates, and a Chart.js bar graph of the 5-year dividend payout history.

3. **Dividend Calculator** → User selects a stock, chooses to calculate by share quantity or investment capital (₹), and adjusts via a number input or range slider. Results instantly display gross dividend, 10% TDS deduction (for dividends > ₹5,000), net payout, and a countdown alert to the eligibility deadline.

4. **AI Assistant** → User types a natural language question or clicks a suggestion chip. The rule-based AI engine parses the query, matches it against stock tickers, financial terms, yield rankings, or strategy keywords, and returns a richly formatted response with follow-up suggestions.

5. **Learn & Guide** → Accordion-based glossary defines key dividend concepts. Strategy cards provide actionable investment advice. A TDS tax banner explains Indian dividend taxation rules.

---

## 📂 Project Structure

```
Share-Dividend-AI/
├── index.html                 # Main HTML entry point
├── css/
│   └── styles.css             # Complete design system (dark/light themes, glassmorphism, responsive)
├── js/
│   ├── data.js                # BSE/NSE stock dataset (14 stocks with full parameters)
│   ├── app.js                 # Application coordinator (navigation, rendering, events, modals)
│   ├── calculator.js          # Dividend payout calculation engine with TDS estimation
│   └── ai-assistant.js        # AI chatbot response engine with query parsing
├── assets/
│   └── screenshots/           # README images
│       ├── dashboard_dark.png
│       ├── calculator_view.png
│       ├── ai_assistant.png
│       ├── guide_learn.png
│       └── workflow_diagram.png
└── README.md                  # This file
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic structure, SEO metadata |
| **Vanilla CSS3** | Custom properties (CSS variables), glassmorphism (`backdrop-filter`), dark/light themes, responsive grid, micro-animations |
| **Vanilla JavaScript (ES6+)** | ES Modules, DOM manipulation, event handling, state management, localStorage |
| **Chart.js** | Interactive bar charts for dividend payout history visualization |
| **Font Awesome 6** | Icon system for navigation, badges, and UI accents |
| **Google Fonts** | Outfit (headings) + Inter (body) for premium typography |

> **No frameworks. No build tools. No backend. Pure HTML/CSS/JS.**

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, Safari)
- Any local HTTP server (for ES6 module support)

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/KeerthiLazarus-Labz/Share-Dividend-AI.git

# 2. Navigate to the project directory
cd Share-Dividend-AI

# 3. Start a local server (pick any method below)

# Option A: Python
python -m http.server 8000

# Option B: Node.js
npx serve .

# Option C: VS Code Live Server Extension
# Right-click index.html → "Open with Live Server"

# 4. Open in browser
# Visit http://localhost:8000
```

---

## 📊 Tracked Stocks (BSE & NSE)

The app tracks **14 prominent Indian dividend-paying stocks** across multiple sectors:

| # | Ticker | Company | Sector | Yield % | Upcoming Ex-Date |
|---|--------|---------|--------|---------|-----------------|
| 1 | VEDL | Vedanta Limited | Metals & Mining | **12.45%** | 2026-07-15 |
| 2 | IOC | Indian Oil Corporation | Oil & Gas | **7.21%** | 2026-07-10 |
| 3 | BPCL | Bharat Petroleum | Oil & Gas | **6.72%** | 2026-08-04 |
| 4 | COALINDIA | Coal India Limited | Mining & Coal | **6.25%** | 2026-07-18 |
| 5 | RECLTD | REC Limited | Finance | **5.85%** | 2026-07-25 |
| 6 | PFC | Power Finance Corp | Finance | **5.50%** | 2026-07-27 |
| 7 | GAIL | GAIL (India) Limited | Gas Utility | **4.89%** | 2026-08-07 |
| 8 | ITC | ITC Limited | FMCG | **3.79%** | 2026-07-22 |
| 9 | HCLTECH | HCL Technologies | IT Services | **3.58%** | 2026-07-20 |
| 10 | INFY | Infosys Limited | IT Services | **2.54%** | 2026-07-28 |
| 11 | TCS | Tata Consultancy Services | IT Services | **1.42%** | 2026-07-16 |
| 12 | BRITANNIA | Britannia Industries | FMCG | **1.37%** | 2026-08-18 |
| 13 | HDFCBANK | HDFC Bank Limited | Banking | **1.18%** | 2026-08-12 |
| 14 | RELIANCE | Reliance Industries | Conglomerate | **0.34%** | 2026-08-14 |

### Key Stock Parameters Tracked

For each stock, the following data points are displayed:

- **Current Price** (₹)
- **Dividend Yield** (%)
- **Dividend Per Share** (₹)
- **P/E Ratio**
- **Market Capitalization** (₹ Crore)
- **Dividend Payout Ratio** (%)
- **5-Year Dividend Growth Rate** (%)
- **Dividend Frequency** (Annual / Interim / Quarterly / Special)
- **Ex-Dividend Date** — The cutoff date for eligibility
- **Record Date** — When shareholding is verified
- **Last Date to Buy** — Auto-calculated (T-1 business day before ex-date)
- **Payment Date** — When the dividend is credited
- **5-Year Dividend History** (2021–2025 payouts per share)

---

## 🤖 AI Assistant — What Can You Ask?

The built-in AI chatbot understands natural language queries. Try:

| Query Type | Example |
|---|---|
| **Specific Stock** | *"Tell me about Vedanta"*, *"ITC dividend details"*, *"TCS"* |
| **Yield Rankings** | *"What is the highest yielding stock?"*, *"Top yield"* |
| **Upcoming Dates** | *"Upcoming dividends"*, *"Next dividend dates"* |
| **Term Definitions** | *"What is ex-dividend date?"*, *"Explain payout ratio"* |
| **Tax Questions** | *"How is TDS calculated?"*, *"Tax on dividends"* |
| **Strategy Advice** | *"Investment tips"*, *"Dividend strategy"* |

---

## 📋 Key Dividend Concepts Explained

| Term | Definition |
|---|---|
| **Dividend Yield** | `(Dividend Per Share / Stock Price) × 100` — shows annual return from dividends |
| **Ex-Dividend Date** | Must own stock *before* this date to receive the dividend |
| **Last Date to Buy** | T-1 business day before ex-date (under India's T+1 settlement) |
| **Record Date** | Company checks shareholder register on this date |
| **Payment Date** | Dividend credited to your bank account (15–30 days after record date) |
| **Payout Ratio** | % of profits distributed as dividends (>80% = aggressive, 30-60% = healthy) |
| **TDS** | 10% Tax Deducted at Source on dividends exceeding ₹5,000/year from one company |

---

## ⚠️ Disclaimer

> **This application is for educational and demonstration purposes only.** The stock data, prices, dates, and yields shown are **simulated/mock data** and do not represent actual real-time market conditions. This is **not financial advice**. Always consult a SEBI-registered financial advisor before making investment decisions.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

Built with ❤️ by **[KeerthiLazarus-Labz](https://github.com/KeerthiLazarus-Labz)**

---

<p align="center">
  <strong>⭐ If you found this project helpful, please consider giving it a star!</strong>
</p>
