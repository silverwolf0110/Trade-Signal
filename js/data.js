/* AI-generated data - written by pipeline.py. Do not edit by hand. */
window.RECS = {
  "asOf": "2026-12-29",
  "sample": false,
  "generatedAt": "2026-12-30T11:23:53+00:00",
  "provider": "deepseek-account",
  "model": "deepseek-flash",
  "market": {
    "regime": "neutral",
    "headline": "Low-volatility tape near 20-day highs, but long-term trend signals stay mixed.",
    "summary": "SPY sits 1.82% above its 20-day average and in the top of its 20-day range, while the VIX at 15.7 is down 9.51% over five days and near the bottom of its own range. QQQ has gained 2.52% over 20 days and trades above its 20- and 50-day averages, but SPY and DIA remain just below their 50- and 200-day averages and QQQ is below its 200-day average. Leadership is concentrated in high-momentum names such as AVGO, PLTR and META, so we stay selective and favor pullbacks over chasing.",
    "keyRisks": [
      "Indices are near the top of their 20-day range, leaving little cushion for a risk-off reversal",
      "SPY, DIA and QQQ remain below or near long-term moving averages, so the uptrend is not broad-based",
      "High-beta semiconductor names show elevated volatility (AVGO 56.3%, AMD 84.5% annualized)"
    ]
  },
  "indices": [
    {
      "name": "S&P 500",
      "ticker": "SPY",
      "value": 736.27,
      "change": -0.31,
      "spark": [
        724.75,
        703.5,
        705.29,
        697.43,
        688.57,
        696.15,
        719.14,
        727.39,
        731.48,
        728.7,
        734.44,
        740.23,
        738.58,
        736.27
      ]
    },
    {
      "name": "Nasdaq 100",
      "ticker": "QQQ",
      "value": 674.72,
      "change": -0.58,
      "spark": [
        653.69,
        632.6,
        640.57,
        631.8,
        626.53,
        638.94,
        667.39,
        677.9,
        677.99,
        669.19,
        677.26,
        680.84,
        678.67,
        674.72
      ]
    },
    {
      "name": "Dow 30",
      "ticker": "DIA",
      "value": 503.8,
      "change": -0.06,
      "spark": [
        507.6,
        491.58,
        490.21,
        485.31,
        477.56,
        479.43,
        490.23,
        495.34,
        497.38,
        497.12,
        500.17,
        504.53,
        504.08,
        503.8
      ]
    },
    {
      "name": "Volatility",
      "ticker": "VIX",
      "value": 15.7,
      "change": 0.96,
      "spark": [
        26.23,
        23.25,
        24.61,
        25.4,
        23.77,
        20.38,
        17.39,
        17.0,
        17.35,
        15.68,
        14.82,
        15.43,
        15.55,
        15.7
      ]
    }
  ],
  "stocks": [
    {
      "symbol": "V",
      "name": "Visa Inc.",
      "sector": "Financials",
      "action": "strong_buy",
      "score": 86,
      "risk": "low",
      "price": 446.89,
      "target": 475.0,
      "stopLow": 430.0,
      "entryZone": [
        440.0,
        447.0
      ],
      "horizonDays": 8,
      "factors": {
        "momentum": 78,
        "trend": 88,
        "volatility": 90,
        "catalyst": 62
      },
      "rationale": "Trades above all key averages (SMA20 +3.21%, SMA50 +5.67%, SMA200 +23.02%) with a 95.2% 20-day range position and modest 17.9% annualized volatility; the 3.28% five-day gain shows steady leadership.",
      "catalysts": [
        "Watch for continued closes above the 20-day average and a hold of the 95.2% range position",
        "Monitor whether payment-volume headlines sustain the recent 3.28% five-day advance"
      ],
      "risks": [
        "A 17.9% volatility reading is low, but a broad market pullback could still drag Visa toward its 50-day average",
        "Range position of 95.2% leaves limited room before a mean-reversion dip"
      ],
      "spark": [
        439.72,
        430.51,
        429.4,
        428.69,
        417.06,
        418.96,
        423.64,
        428.21,
        432.7,
        438.72,
        440.76,
        447.41,
        447.08,
        446.89
      ]
    },
    {
      "symbol": "META",
      "name": "Meta Platforms Inc.",
      "sector": "Communication Services",
      "action": "buy",
      "score": 81,
      "risk": "medium",
      "price": 722.07,
      "target": 770.0,
      "stopLow": 685.0,
      "entryZone": [
        700.0,
        722.0
      ],
      "horizonDays": 7,
      "factors": {
        "momentum": 74,
        "trend": 84,
        "volatility": 58,
        "catalyst": 60
      },
      "rationale": "Above SMA20 (+5.95%), SMA50 (+11.26%) and SMA200 (+14.49%) after a 13.99% 20-day gain; an 81.5% range position and 36.9% volatility fit a buy-on-strength setup.",
      "catalysts": [
        "Watch for a breakout above the 20-day high with the volume ratio improving from 0.63",
        "Monitor follow-through after the flat five-day performance (-0.06%)"
      ],
      "risks": [
        "36.9% annualized volatility means a 5% drawdown is plausible",
        "Recent headline flow is mixed; a failed breakout could retest the 20-day average"
      ],
      "spark": [
        651.17,
        649.34,
        687.34,
        659.14,
        657.72,
        677.91,
        703.8,
        712.46,
        722.49,
        732.04,
        730.22,
        736.89,
        729.11,
        722.07
      ]
    },
    {
      "symbol": "AVGO",
      "name": "Broadcom Inc.",
      "sector": "Semiconductors",
      "action": "buy",
      "score": 79,
      "risk": "high",
      "price": 397.98,
      "target": 430.0,
      "stopLow": 370.0,
      "entryZone": [
        385.0,
        398.0
      ],
      "horizonDays": 7,
      "factors": {
        "momentum": 82,
        "trend": 86,
        "volatility": 40,
        "catalyst": 68
      },
      "rationale": "A 22.72% 20-day gain with price above SMA20 (+10.81%), SMA50 (+16.81%) and SMA200 (+7.53%); the 92.7% range position confirms strong momentum, though 56.3% volatility argues for sizing discipline.",
      "catalysts": [
        "Watch for a hold above the 20-day average after the 1.52% one-day pullback",
        "Monitor whether AI-infrastructure news flow continues to support the breakout"
      ],
      "risks": [
        "56.3% annualized volatility can produce sharp reversals",
        "At 92.7% of the 20-day range, chasing strength risks buying near a short-term top"
      ],
      "spark": [
        316.37,
        322.66,
        350.8,
        348.12,
        349.95,
        360.68,
        389.05,
        391.05,
        399.79,
        388.94,
        399.65,
        398.38,
        404.12,
        397.98
      ]
    },
    {
      "symbol": "PLTR",
      "name": "Palantir Technologies",
      "sector": "Technology",
      "action": "buy",
      "score": 77,
      "risk": "high",
      "price": 208.53,
      "target": 225.0,
      "stopLow": 193.0,
      "entryZone": [
        198.0,
        208.0
      ],
      "horizonDays": 7,
      "factors": {
        "momentum": 84,
        "trend": 84,
        "volatility": 38,
        "catalyst": 66
      },
      "rationale": "Up 23.84% over 20 days and above all key averages (SMA20 +9.32%, SMA50 +15.11%, SMA200 +30.76%) with a 93.9% range position; 44.4% volatility keeps risk high.",
      "catalysts": [
        "Watch for a decisive break above the high implied by the 93.9% range position",
        "Monitor the volume ratio (0.77) for confirmation of the advance"
      ],
      "risks": [
        "44.4% annualized volatility and a 93.9% range position amplify pullback risk",
        "Mixed recent headlines could trigger profit-taking"
      ],
      "spark": [
        188.41,
        180.87,
        179.83,
        175.89,
        177.96,
        182.96,
        194.8,
        204.26,
        207.04,
        205.75,
        207.83,
        208.16,
        206.82,
        208.53
      ]
    },
    {
      "symbol": "XOM",
      "name": "Exxon Mobil Corp.",
      "sector": "Energy",
      "action": "buy",
      "score": 74,
      "risk": "medium",
      "price": 162.84,
      "target": 174.0,
      "stopLow": 155.0,
      "entryZone": [
        158.0,
        163.0
      ],
      "horizonDays": 7,
      "factors": {
        "momentum": 76,
        "trend": 66,
        "volatility": 62,
        "catalyst": 60
      },
      "rationale": "The 4.45% five-day gain and 0.89% one-day rise have lifted price 3.13% above SMA20 and 3.22% above SMA200; the 84.3% range position is constructive even though price is 1.58% below SMA50.",
      "catalysts": [
        "Watch for a reclaim of the 50-day average with the volume ratio holding near 0.72",
        "Monitor energy-sector follow-through after the 0.89% one-day advance"
      ],
      "risks": [
        "Price remains slightly below its 50-day average",
        "27.6% annualized volatility can quickly erase a 4.45% five-day gain"
      ],
      "spark": [
        163.31,
        161.01,
        152.54,
        151.23,
        146.63,
        146.9,
        150.13,
        154.31,
        155.9,
        158.67,
        159.18,
        160.16,
        161.4,
        162.84
      ]
    },
    {
      "symbol": "COST",
      "name": "Costco Wholesale Corp.",
      "sector": "Consumer Staples",
      "action": "watch",
      "score": 68,
      "risk": "low",
      "price": 1056.83,
      "target": 1110.0,
      "stopLow": 1015.0,
      "entryZone": [
        1030.0,
        1057.0
      ],
      "horizonDays": 8,
      "factors": {
        "momentum": 62,
        "trend": 64,
        "volatility": 86,
        "catalyst": 52
      },
      "rationale": "Price is roughly flat versus SMA20 (-0.09%) and SMA50 (+0.14%) yet 7.03% above SMA200, with the lowest volatility among the picks (17.6%); a 49.2% range position signals a waiting game.",
      "catalysts": [
        "Watch for a breakout from the mid-range consolidation above the 20-day average",
        "Monitor post-earnings commentary for confirmation of the recent 2.55% five-day gain"
      ],
      "risks": [
        "The 20-day change of -2.12% shows momentum is not yet positive",
        "A 49.2% range position offers no clear directional edge"
      ],
      "spark": [
        1081.25,
        1066.32,
        1048.88,
        1036.56,
        1011.81,
        1013.51,
        1019.7,
        1041.02,
        1030.56,
        1047.7,
        1046.57,
        1051.81,
        1053.08,
        1056.83
      ]
    }
  ]
};
