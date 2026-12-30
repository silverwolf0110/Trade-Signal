/* Stock Signals — recommendation data.
 *
 * THIS IS SAMPLE DATA for demonstrating the dashboard. Replace window.RECS with
 * output from your own research pipeline. Field-by-field schema: see README.md.
 * Keep this file valid JavaScript — the page loads it directly, no build step.
 */
window.RECS = {
  asOf: "2026-12-30",
  sample: true,
  indices: [
    {
      name: "S&P 500", ticker: "SPY", value: 692.14, change: 0.42,
      spark: [684.2, 685.9, 683.1, 686.4, 688.0, 687.2, 689.5, 690.1, 688.4, 690.8, 691.6, 690.2, 692.5, 692.14]
    },
    {
      name: "Nasdaq 100", ticker: "QQQ", value: 621.87, change: 0.65,
      spark: [612.4, 614.9, 611.2, 615.8, 618.3, 616.1, 619.7, 621.0, 618.6, 622.4, 623.8, 620.9, 624.1, 621.87]
    },
    {
      name: "Dow 30", ticker: "DIA", value: 471.33, change: -0.08,
      spark: [472.8, 470.2, 471.9, 469.5, 471.0, 472.6, 470.8, 472.2, 473.0, 471.1, 469.8, 471.5, 472.9, 471.33]
    },
    {
      name: "Volatility", ticker: "VIX", value: 14.80, change: -3.20,
      spark: [16.8, 17.2, 16.4, 15.9, 16.3, 15.6, 15.1, 15.5, 14.9, 15.3, 14.6, 14.2, 15.1, 14.80]
    }
  ],
  stocks: [
    {
      symbol: "NVDA", name: "NVIDIA Corp.", sector: "Semiconductors",
      action: "strong_buy", score: 88, risk: "medium",
      price: 186.40, target: 224.00, stopLow: 168.00,
      entryZone: [178.00, 188.00], horizonDays: 7,
      factors: { momentum: 91, trend: 88, volatility: 72, catalyst: 88 },
      rationale: "Accelerating data-center demand keeps momentum intact; price is coiling just under resistance after a controlled pullback toward the 20-day average.",
      catalysts: [
        "Next-gen accelerator roadmap updates at January partner events",
        "Cloud capex guidance from hyperscaler earnings next month"
      ],
      risks: [
        "Export-control headlines can gap the stock",
        "Crowded positioning amplifies drawdowns"
      ],
      spark: [172, 169, 166, 170, 175, 181, 178, 176, 180, 184, 182, 185, 188, 186.4]
    },
    {
      symbol: "MSFT", name: "Microsoft Corp.", sector: "Technology",
      action: "buy", score: 81, risk: "low",
      price: 505.20, target: 560.00, stopLow: 472.00,
      entryZone: [492.00, 510.00], horizonDays: 10,
      factors: { momentum: 88, trend: 90, volatility: 85, catalyst: 60 },
      rationale: "Steady uptrend on cloud and AI services demand; low-volatility profile suits a conservative swing entry near support.",
      catalysts: [
        "Azure growth reacceleration watch in the next earnings cycle",
        "Copilot seat-expansion disclosures"
      ],
      risks: [
        "Premium multiple is sensitive to rate moves"
      ],
      spark: [492, 488, 495, 499, 503, 497, 494, 500, 507, 503, 508, 512, 507, 505.2]
    },
    {
      symbol: "LLY", name: "Eli Lilly & Co.", sector: "Healthcare",
      action: "buy", score: 78, risk: "medium",
      price: 942.50, target: 1040.00, stopLow: 878.00,
      entryZone: [915.00, 950.00], horizonDays: 8,
      factors: { momentum: 84, trend: 82, volatility: 70, catalyst: 80 },
      rationale: "Obesity-drug franchise momentum continues; breakout attempt above recent range highs on above-average volume.",
      catalysts: [
        "New obesity-trial data readouts early next quarter",
        "Manufacturing capacity-expansion updates"
      ],
      risks: [
        "Drug-pricing policy headlines",
        "Rich valuation vs. healthcare peers"
      ],
      spark: [905, 912, 925, 918, 930, 944, 938, 951, 960, 947, 939, 948, 955, 942.5]
    },
    {
      symbol: "AVGO", name: "Broadcom Inc.", sector: "Semiconductors",
      action: "buy", score: 76, risk: "medium",
      price: 372.80, target: 415.00, stopLow: 348.00,
      entryZone: [358.00, 375.00], horizonDays: 7,
      factors: { momentum: 80, trend: 84, volatility: 76, catalyst: 74 },
      rationale: "Custom-silicon backlog headlines support the trend; constructive consolidation above the 50-day average.",
      catalysts: [
        "Hyperscaler custom-chip volume commitments",
        "Software-segment margin updates"
      ],
      risks: [
        "Customer concentration among top AI buyers"
      ],
      spark: [352, 348, 356, 361, 358, 365, 370, 366, 372, 377, 371, 375, 379, 372.8]
    },
    {
      symbol: "META", name: "Meta Platforms Inc.", sector: "Communication Services",
      action: "buy", score: 77, risk: "medium",
      price: 668.40, target: 730.00, stopLow: 628.00,
      entryZone: [640.00, 670.00], horizonDays: 8,
      factors: { momentum: 82, trend: 85, volatility: 74, catalyst: 66 },
      rationale: "Advertising demand resilient; trend channel intact with constructive relative strength vs. peers.",
      catalysts: [
        "AI ad-targeting rollout updates",
        "Capex guidance commentary"
      ],
      risks: [
        "Regulatory rulings on platform fees"
      ],
      spark: [641, 636, 644, 651, 647, 655, 662, 657, 664, 671, 665, 672, 666, 668.4]
    },
    {
      symbol: "PLTR", name: "Palantir Technologies", sector: "Technology",
      action: "buy", score: 79, risk: "high",
      price: 78.90, target: 92.00, stopLow: 70.50,
      entryZone: [72.00, 82.00], horizonDays: 6,
      factors: { momentum: 93, trend: 86, volatility: 38, catalyst: 78 },
      rationale: "Strong momentum at a premium valuation with high volatility; only for risk-tolerant sizing, entry on shallow pullbacks.",
      catalysts: [
        "U.S. commercial AIP adoption metrics",
        "New government contract awards"
      ],
      risks: [
        "Extreme multiple vulnerable to de-rating",
        "Insider-sale news flow"
      ],
      spark: [70, 74, 71, 78, 82, 79, 85, 88, 83, 89, 86, 92, 88, 78.9]
    },
    {
      symbol: "JPM", name: "JPMorgan Chase & Co.", sector: "Financials",
      action: "buy", score: 74, risk: "low",
      price: 312.60, target: 345.00, stopLow: 293.00,
      entryZone: [302.00, 315.00], horizonDays: 8,
      factors: { momentum: 78, trend: 80, volatility: 84, catalyst: 72 },
      rationale: "Net-interest-income tailwind with clean technicals; higher-low structure intact above the rising 50-day.",
      catalysts: [
        "Q4 bank-earnings kick-off sets the tone",
        "Capital-return guidance"
      ],
      risks: [
        "Credit-loss reserve revisions"
      ],
      spark: [301, 298, 304, 308, 305, 309, 314, 311, 316, 319, 315, 318, 314, 312.6]
    },
    {
      symbol: "CAT", name: "Caterpillar Inc.", sector: "Industrials",
      action: "buy", score: 73, risk: "medium",
      price: 566.10, target: 618.00, stopLow: 532.00,
      entryZone: [550.00, 570.00], horizonDays: 9,
      factors: { momentum: 76, trend: 79, volatility: 78, catalyst: 68 },
      rationale: "Backlog strength and the infrastructure capex cycle; orderly uptrend with shallow pullbacks.",
      catalysts: [
        "Dealer-inventory normalization data",
        "Infrastructure-funding disbursement pace"
      ],
      risks: [
        "Machinery order softness in China"
      ],
      spark: [541, 537, 545, 551, 548, 555, 561, 557, 563, 570, 565, 571, 567, 566.1]
    },
    {
      symbol: "V", name: "Visa Inc.", sector: "Financials",
      action: "buy", score: 72, risk: "low",
      price: 352.10, target: 384.00, stopLow: 332.00,
      entryZone: [345.00, 355.00], horizonDays: 9,
      factors: { momentum: 74, trend: 81, volatility: 88, catalyst: 58 },
      rationale: "Payments volumes steady; quiet grinder above the 50-day with low drawdown risk.",
      catalysts: [
        "Cross-border travel volume trends",
        "Consumer-payment growth prints"
      ],
      risks: [
        "Routing and fee-regulation headlines"
      ],
      spark: [342, 344, 341, 346, 349, 347, 351, 354, 350, 355, 357, 353, 356, 352.1]
    },
    {
      symbol: "AMD", name: "Advanced Micro Devices", sector: "Semiconductors",
      action: "watch", score: 66, risk: "high",
      price: 158.20, target: 182.00, stopLow: 145.00,
      entryZone: [148.00, 160.00], horizonDays: 7,
      factors: { momentum: 72, trend: 60, volatility: 48, catalyst: 70 },
      rationale: "High-beta AI name in a wide base; attractive on strength, but position size accordingly.",
      catalysts: [
        "MI-series accelerator milestone updates",
        "Client-CPU share gains"
      ],
      risks: [
        "Export rules on China AI chips",
        "Rival roadmap announcements"
      ],
      spark: [171, 167, 162, 158, 152, 149, 153, 147, 143, 150, 155, 151, 160, 158.2]
    },
    {
      symbol: "COST", name: "Costco Wholesale Corp.", sector: "Consumer Staples",
      action: "watch", score: 68, risk: "low",
      price: 918.30, target: 985.00, stopLow: 869.00,
      entryZone: [900.00, 925.00], horizonDays: 10,
      factors: { momentum: 62, trend: 78, volatility: 82, catalyst: 55 },
      rationale: "Defensive compounder near fair value; watch for a volume-backed push through consolidation highs.",
      catalysts: [
        "Monthly sales prints",
        "Membership-fee increase lap completes"
      ],
      risks: [
        "Limited upside if the consumer softens"
      ],
      spark: [921, 915, 918, 912, 917, 922, 916, 913, 919, 915, 921, 917, 920, 918.3]
    },
    {
      symbol: "XOM", name: "Exxon Mobil Corp.", sector: "Energy",
      action: "watch", score: 61, risk: "medium",
      price: 118.90, target: 131.00, stopLow: 111.00,
      entryZone: [113.00, 120.00], horizonDays: 9,
      factors: { momentum: 58, trend: 55, volatility: 66, catalyst: 62 },
      rationale: "Energy perking up as crude stabilizes; range trade until proven otherwise — treat as a watchlist candidate.",
      catalysts: [
        "OPEC+ meeting outcome",
        "Refining-margin recovery data"
      ],
      risks: [
        "Crude selloff on demand worries"
      ],
      spark: [122, 119, 121, 117, 115, 118, 116, 114, 117, 115, 119, 117, 120, 118.9]
    },
    {
      symbol: "UNH", name: "UnitedHealth Group", sector: "Healthcare",
      action: "watch", score: 58, risk: "medium",
      price: 336.70, target: 365.00, stopLow: 316.00,
      entryZone: [325.00, 340.00], horizonDays: 10,
      factors: { momentum: 35, trend: 42, volatility: 52, catalyst: 58 },
      rationale: "Policy-headline pressure has the stock stretched below trend; needs a stabilization week before any entry.",
      catalysts: [
        "Guidance-reset clarity at the January investor day",
        "Medicare-rate final rule"
      ],
      risks: [
        "Ongoing policy investigations"
      ],
      spark: [362, 358, 353, 349, 352, 346, 341, 338, 342, 337, 333, 339, 335, 336.7]
    },
    {
      symbol: "PEP", name: "PepsiCo Inc.", sector: "Consumer Staples",
      action: "watch", score: 55, risk: "low",
      price: 146.80, target: 159.00, stopLow: 138.00,
      entryZone: [142.00, 150.00], horizonDays: 10,
      factors: { momentum: 44, trend: 50, volatility: 78, catalyst: 52 },
      rationale: "Defensive but momentum-less; the margin-recovery story needs another quarter to prove out.",
      catalysts: [
        "Cost-savings program milestones",
        "Portfolio shift toward better-for-you SKUs"
      ],
      risks: [
        "Volume declines persist"
      ],
      spark: [149, 147, 148, 146, 147, 145, 146, 144, 146, 145, 147, 146, 148, 146.8]
    }
  ]
};
