/*
  ALL TEXT, LINKS AND LEVELS OF THE WEBSITE ARE IN THIS FILE.

  To change a description, edit the text between the quotes.
  To change a level, write "Advanced", "Intermediate" or "Beginner". The project then moves to that block.
  Each block needs an intro text for its level in CATEGORIES.
  To change a picture, put a new one in the images folder under the same name.
  The order of the projects in each category is set in CATEGORIES (first = shown first).
*/

const GITHUB = "https://github.com/andorvarsanyi/";
const POWERBI = "https://app.powerbi.com/view?r=";
const TABLEAU = "https://public.tableau.com/app/profile/andor.varsanyi5689/viz/";

const CATEGORIES = [
  {
    id: "power-bi", part: "powerbi", name: "Power BI",
    intro: {
      Advanced: "Interactive dashboards for banking, e-commerce, HR and controlling. Click a picture to open the live version. The companies are invented, so everything can be shown openly."
    },
    order: ["swiss-bank-advisor-performance", "online-shop-europe", "sme-credit-risk-europe", "swiss-bank-employee-turnover", "plan-vs-actual-europe"]
  },
  {
    id: "research-papers", part: "paper", name: "Research papers",
    intro: {
      Advanced: "Studies on credit risk, the stock market and central banks, each with the full paper and its code."
    },
    order: ["credit-default-ml", "equity-premium-ml", "fomc-tone-treasury-yields", "credit-pd-scorecard"]
  },
  {
    id: "python", part: "python", name: "Python",
    intro: {
      Advanced: "Statistics, forecasting and simulations. The first four projects belong to the research papers.",
      Intermediate: "Data analysis for banking, e-commerce, HR, controlling, global health and air travel."
    },
    order: ["credit-default-ml", "equity-premium-ml", "fomc-tone-treasury-yields", "credit-pd-scorecard", "london-bike-demand", "sme-credit-risk-europe",
            "swiss-bank-advisor-performance", "online-shop-europe", "swiss-bank-employee-turnover", "plan-vs-actual-europe", "covid-excess-mortality", "british-airways-reviews"]
  },
  {
    id: "sql", part: "sql", name: "SQL",
    intro: {
      Advanced: "Databases built from raw data, with quality checks and more complex queries on banks, bond markets, global health and transport.",
      Intermediate: "Data models and queries that answer business questions in banking, e-commerce, HR, controlling and air travel."
    },
    order: ["fomc-tone-treasury-yields", "us-bank-early-warning-sql", "czech-bank-credit-risk-sql", "covid-excess-mortality", "london-bike-demand",
            "swiss-bank-advisor-performance", "online-shop-europe", "sme-credit-risk-europe", "swiss-bank-employee-turnover", "plan-vs-actual-europe", "british-airways-reviews"]
  },
  {
    id: "machine-learning", part: "ml", name: "Machine learning",
    intro: {
      Advanced: "Models for credit risk, financial markets and demand forecasting. The first four projects belong to the research papers.",
      Intermediate: "A model that learns from written text."
    },
    order: ["credit-default-ml", "equity-premium-ml", "fomc-tone-treasury-yields", "credit-pd-scorecard", "london-bike-demand", "sme-credit-risk-europe", "british-airways-reviews"]
  },
  {
    id: "tableau", part: "tableau", name: "Tableau",
    intro: {
      Intermediate: "Interactive dashboards on bike sharing, air travel and global health. Click a picture to open the live version."
    },
    order: ["london-bike-demand", "british-airways-reviews", "covid-excess-mortality"]
  }
];

const PROJECTS = {
  "sme-credit-risk-europe": {
    title: "Business Lending: Credit Risk in Europe",
    about: "A lender with 11,671 loans to small and medium-sized businesses in 10 European countries. The project covers defaults, pricing and a stress test.",
    pdf: "reports/dashboard/dashboard.pdf",
    parts: {
      powerbi: { level: "Advanced", link: POWERBI + "eyJrIjoiNTNjODE3YzItYTFhYS00MDFmLTk2MDUtODNkMTAwNTg2YTI3IiwidCI6ImEyYjcwMWExLWE0OTUtNDM4Zi04MGQ4LWE3ZDZiMWJhNWE3YiJ9",
        text: "Risk dashboard for a lender with 11,671 loans to small and medium-sized businesses in 10 European countries. It covers defaults, interest margins, sectors and a stress test." },
      python: { level: "Advanced", link: "notebooks/credit_risk.ipynb",
        text: "Builds a credit score for business loans, tests it on later years and simulates how large the losses could get in a crisis." },
      ml: { level: "Advanced", link: "notebooks/credit_risk.ipynb",
        text: "Trains models that estimate how likely a business loan is to default, and compares them with the lender's own credit grades." },
      sql: { level: "Intermediate", link: "sql",
        text: "Eleven queries on the loan book: defaults by year and sector, late payments, collateral and the yearly result." }
    }
  },
  "online-shop-europe": {
    title: "E-Commerce: Conversion and Returns",
    about: "An online shop that sells 62 products in 12 European countries. The project follows customers from the first click to the returned parcel.",
    pdf: "reports/dashboard/dashboard.pdf",
    parts: {
      powerbi: { level: "Advanced", link: POWERBI + "eyJrIjoiYjI0NDczYWItOGNmZC00NmU2LTllZGMtMjc1OTI3YWJiZGM4IiwidCI6ImEyYjcwMWExLWE0OTUtNDM4Zi04MGQ4LWE3ZDZiMWJhNWE3YiJ9",
        text: "Dashboard for an online shop that sells in 12 European countries. It follows customers from the first click to the returned parcel: sales, checkout, discounts, returns and profit." },
      python: { level: "Intermediate", link: "notebooks/online_shop.ipynb",
        text: "Evaluates an A/B test of a new checkout page and studies what stops visitors from completing their order." },
      sql: { level: "Intermediate", link: "sql",
        text: "Ten queries on website visits and orders: the sales funnel, countries, advertising channels, discounts, returns and profit per order." }
    }
  },
  "plan-vs-actual-europe": {
    title: "Financial Controlling: Plan vs Actual",
    about: "A European manufacturer of tools and garden equipment. The project compares the yearly plan with the actual results.",
    pdf: "reports/dashboard/dashboard.pdf",
    parts: {
      powerbi: { level: "Advanced", link: POWERBI + "eyJrIjoiZGE4NTgzYTItNGE2My00NGYzLWI0NzItYjdjMjk1NGJhOWQ3IiwidCI6ImEyYjcwMWExLWE0OTUtNDM4Zi04MGQ4LWE3ZDZiMWJhNWE3YiJ9",
        text: "Controlling dashboard for a European manufacturer of tools and garden equipment. It compares planned and actual profit and covers prices, costs, sales forecasts and stock." },
      python: { level: "Intermediate", link: "notebooks/plan_vs_actual.ipynb",
        text: "Studies year-end budget spending, the accuracy of sales forecasts and how much stock the company needs." },
      sql: { level: "Intermediate", link: "sql",
        text: "Ten queries that compare planned and actual figures by country, product and department, including a step-by-step profit bridge." }
    }
  },
  "swiss-bank-advisor-performance": {
    title: "Swiss Banking: Advisor Performance",
    about: "A Swiss retail bank with 240 client advisors in 30 branches. The project covers advisor performance, client loyalty and revenue growth.",
    pdf: "reports/dashboard/dashboard.pdf",
    parts: {
      powerbi: { level: "Advanced", link: POWERBI + "eyJrIjoiMWViNjVhMjAtZDUwZS00OTE0LTk1MjAtMDgyZjAxOWRlY2U4IiwidCI6ImEyYjcwMWExLWE0OTUtNDM4Zi04MGQ4LWE3ZDZiMWJhNWE3YiJ9",
        text: "Sales dashboard for a Swiss retail bank with 240 client advisors in 30 branches. It covers revenue, advisor rankings, products, sales channels and client loyalty." },
      python: { level: "Intermediate", link: "notebooks/advisor_performance.ipynb",
        text: "Compares bank advisors who look after similar clients, studies how product use and client loyalty are linked, and forecasts monthly sales." },
      sql: { level: "Intermediate", link: "sql",
        text: "Ten queries on the bank's sales data: revenue by region and product, advisor rankings, client loyalty and products bought together." }
    }
  },
  "swiss-bank-employee-turnover": {
    title: "HR Analytics: Hiring and Turnover",
    about: "A Swiss retail bank with about 4,300 employees. The project covers hiring trends, recruitment channels and why people leave.",
    pdf: "reports/dashboard/dashboard.pdf",
    parts: {
      powerbi: { level: "Advanced", link: POWERBI + "eyJrIjoiOWQzMTBhNWYtMGVhMC00N2QzLWFkM2ItNThkMGI1MGRhZGM3IiwidCI6ImEyYjcwMWExLWE0OTUtNDM4Zi04MGQ4LWE3ZDZiMWJhNWE3YiJ9",
        text: "HR dashboard for a Swiss bank with about 4,300 employees. It covers hiring trends, recruitment channels and costs, employee turnover, early leavers and a new onboarding programme." },
      python: { level: "Intermediate", link: "notebooks/employee_turnover.ipynb",
        text: "Follows new hires over time to study how long they stay, by age and recruitment channel, and evaluates the bank's onboarding programme." },
      sql: { level: "Intermediate", link: "sql",
        text: "Ten queries on the bank's staff data: headcount, hiring needs, reasons for leaving, recruitment costs and how long employees stay." }
    }
  },
  "fomc-tone-treasury-yields": {
    title: "Do the Fed's Words Move Interest Rates?",
    about: "A study of 225 statements by the US Federal Reserve: their tone, and how the bond market moves after their release.",
    parts: {
      paper: { level: "Advanced", link: "paper/paper.pdf",
        text: "Studies whether the tone of US Federal Reserve statements moves government bond yields in the 30 minutes after their release. It covers 225 statements from 2000 to 2026." },
      python: { level: "Advanced", link: "notebooks/03_tone_and_treasury_yields.ipynb",
        text: "Four notebooks that clean the Fed's statements, measure their tone and link it to movements in the bond market." },
      ml: { level: "Advanced", link: "notebooks/02_tone_classification.ipynb",
        text: "Nine models, from word lists to neural networks, learn to classify the Fed's sentences as strict, relaxed or neutral." },
      sql: { level: "Advanced", link: "sql",
        text: "A database of Fed statements and bond market data, with quality checks and queries on tone, rate decisions and yields." }
    }
  },
  "equity-premium-ml": {
    title: "Can Machine Learning Predict the Stock Market?",
    about: "A comparison of 11 forecasting models on 97 years of US stock market data.",
    parts: {
      paper: { level: "Advanced", link: "paper/paper.pdf",
        text: "Compares 11 forecasting models on 97 years of US stock market data and tests whether an investor could earn money with them, including trading costs." },
      python: { level: "Advanced", link: "notebooks/equity_premium_ml.ipynb",
        text: "Builds monthly stock market forecasts for 1957 to 2023, using only the data available at the time, and tests them as an investment strategy." },
      ml: { level: "Advanced", link: "notebooks/equity_premium_ml.ipynb",
        text: "Compares regression models, random forest, XGBoost and a neural network on stock market data, and checks them for overfitting." }
    }
  },
  "credit-pd-scorecard": {
    title: "Should Banks Replace Their Credit Scorecard?",
    about: "The classic credit scorecard used by banks, compared with modern machine learning on 30,000 credit card clients.",
    parts: {
      paper: { level: "Advanced", link: "paper/main.pdf",
        text: "Compares the classic scorecard used by banks with XGBoost and a neural network on 30,000 credit card clients: accuracy, fairness, explainability and cost." },
      python: { level: "Advanced", link: "notebooks/pd_scorecard.ipynb",
        text: "Builds a bank-style credit scorecard from scratch and calculates expected losses and capital requirements." },
      ml: { level: "Advanced", link: "notebooks/pd_scorecard.ipynb",
        text: "Trains XGBoost and a neural network to predict missed credit card payments, and shows which client details drive each prediction." }
    }
  },
  "credit-default-ml": {
    title: "Predicting Credit Card Defaults with Machine Learning",
    about: "Predicting missed payments for 30,000 credit card clients of a Taiwanese bank, with classic statistics and machine learning.",
    parts: {
      paper: { level: "Advanced", link: "paper/paper.pdf",
        text: "Predicts which of 30,000 credit card clients of a Taiwanese bank will miss their next payment. It compares logistic regression, random forest and a neural network." },
      python: { level: "Advanced", link: "credit_default_ml.ipynb",
        text: "A complete credit risk analysis in one notebook: data cleaning, clients' payment behaviour, model building and evaluation." },
      ml: { level: "Advanced", link: "credit_default_ml.ipynb",
        text: "Builds and tunes four models for credit card defaults, then tests their accuracy, their reliability and whether they treat men and women alike." }
    }
  },
  "london-bike-demand": {
    title: "London Bike Sharing: Demand and Weather",
    about: "Two years of hourly bike rentals in London: commuting, weather, holidays and strikes, and a forecast for the next day.",
    parts: {
      tableau: { level: "Intermediate", link: TABLEAU + "LondonBikeRides_17283996974890/Dashboard",
        text: "Dashboard on bike rentals in London. It shows rentals over time and how they vary with temperature, wind, weather and time of day." },
      python: { level: "Advanced", link: "notebooks/bike_demand_drivers_and_forecast.ipynb",
        text: "Analyses how weather, commuting, public holidays and Tube strikes influence bike rentals in London." },
      ml: { level: "Advanced", link: "notebooks/bike_demand_drivers_and_forecast.ipynb",
        text: "Forecasts London's bike rentals for every hour of the next day, using calendar and weather data." },
      sql: { level: "Advanced", link: "sql",
        text: "Nine queries on two years of hourly rental data: rush hours, weekends, weather, unusual days and missing records." }
    }
  },
  "british-airways-reviews": {
    title: "British Airways: Passenger Reviews",
    about: "1,324 passenger reviews of British Airways: ratings, written comments and what makes people recommend the airline.",
    parts: {
      tableau: { level: "Intermediate", link: TABLEAU + "BritishAirwaysReviews_17290336573510/Dashboard1",
        text: "Dashboard on passenger reviews of British Airways. It shows ratings for seats, food, cabin staff and service by month, country and aircraft." },
      python: { level: "Intermediate", link: "notebooks/ba_review_drivers.ipynb",
        text: "Analyses 1,324 passenger reviews to study which parts of a flight matter most when people recommend the airline." },
      ml: { level: "Intermediate", link: "notebooks/ba_review_drivers.ipynb",
        text: "A text model that reads passenger reviews and predicts whether the writer recommends British Airways." },
      sql: { level: "Intermediate", link: "sql",
        text: "Nine queries on passenger reviews: data checks, ratings by cabin and traveller type, airports and the topics people write about." }
    }
  },
  "covid-excess-mortality": {
    title: "COVID-19: Deaths and Vaccination Worldwide",
    about: "Global COVID-19 data: official deaths, excess mortality and the speed of vaccination in different countries.",
    parts: {
      tableau: { level: "Intermediate", link: TABLEAU + "COVID-19_17283452139880/Dashboard",
        text: "Dashboard on COVID-19 vaccination worldwide, with a map, a country comparison and charts on income and age." },
      python: { level: "Intermediate", link: "notebooks/covid_excess_mortality.ipynb",
        text: "Compares official COVID-19 deaths with excess mortality in 78 countries, and studies the link between early vaccination and later deaths." },
      sql: { level: "Advanced", link: "sql",
        text: "Ten queries on 429,435 rows of global COVID-19 data: waves by country, death rates, vaccination speed and excess mortality." }
    }
  },
  "us-bank-early-warning-sql": {
    title: "US Bank Failures: Early-Warning System",
    about: "An early-warning system for US banks, built on public quarterly reports.",
    parts: {
      sql: { level: "Advanced", link: "sql",
        text: "An early-warning system for US banks, built on public reports from 2019 to 2026. It ranks banks by risk and is tested on 21 real bank failures, including Silicon Valley Bank." }
    }
  },
  "czech-bank-credit-risk-sql": {
    title: "Czech Banking: Warning Signs of Loan Default",
    about: "Real, anonymised data of a Czech bank, used to study which loans run into trouble.",
    parts: {
      sql: { level: "Advanced", link: "sql",
        text: "Analyses one million real transactions of a Czech bank to study which account behaviour signals that a loan may not be repaid." }
    }
  }
};
