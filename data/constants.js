export const QUESTS = [
  {
    id:"q1",title:"Welcome to Financial Freedom",category:"tutorial",icon:"\u{1F3DB}\uFE0F",
    difficulty:1,xpReward:100,goldReward:50,requiredLevel:1,
    description:"Understand income, expenses, taxes and create your first zero-based budget.",
    questions:[
      {q:"You earn $45,000/year. After 25% taxes, what is your approximate monthly take-home?",options:["$1,875","$2,813","$3,750","$4,500"],correct:1,explanation:"$45,000 \u00D7 0.75 = $33,750 / 12 = $2,813/month net income."},
      {q:"Which of these is a FIXED expense?",options:["Dining out","Monthly rent","Grocery shopping","Entertainment"],correct:1,explanation:"Fixed expenses stay the same each month \u2014 rent, loan payments, insurance premiums."},
      {q:"In zero-based budgeting, Income \u2212 Expenses \u2212 Savings equals:",options:["10% surplus","Your savings goal","$0","Your investment fund"],correct:2,explanation:"Zero-based budgeting means every dollar has a purpose: Income \u2212 Expenses \u2212 Savings = $0."},
    ]
  },
  {
    id:"q2",title:"Emergency Fund Dungeon",category:"saving",icon:"\u{1F6E1}\uFE0F",
    difficulty:2,xpReward:200,goldReward:100,requiredLevel:1,
    description:"Learn why emergency funds are critical and calculate your 3-6 month safety net.",
    questions:[
      {q:"The recommended size for an emergency fund is:",options:["1 month of expenses","2\u20133 months","3\u20136 months","12 months"],correct:2,explanation:"Financial experts recommend 3\u20136 months of living expenses for adequate protection."},
      {q:"Best place to keep your emergency fund:",options:["Stock market","High-yield savings account","Under your mattress","Retirement account"],correct:1,explanation:"Emergency funds need to be liquid and safe \u2014 high-yield savings accounts are ideal."},
      {q:"Your monthly expenses are $3,000. What is your MINIMUM emergency fund goal?",options:["$3,000","$6,000","$9,000","$18,000"],correct:2,explanation:"$3,000 \u00D7 3 months = $9,000 minimum. Up to $18,000 (6 months) is recommended."},
    ]
  },
  {
    id:"q3",title:"Credit Card Challenge",category:"credit",icon:"\u{1F4B3}",
    difficulty:2,xpReward:250,goldReward:150,requiredLevel:2,
    description:"Master credit cards as a tool \u2014 APR, utilization, grace periods, and rewards.",
    questions:[
      {q:"$5,000 credit limit, $1,500 balance. What is your credit utilization?",options:["15%","30%","33%","50%"],correct:1,explanation:"$1,500 / $5,000 = 30% utilization. Keep it below 30% to protect your credit score."},
      {q:"20% APR on $1,000 balance for 1 year. Approximate interest paid:",options:["$20","$100","$200","$400"],correct:2,explanation:"$1,000 \u00D7 20% = $200 in interest per year (simplified \u2014 actual compounds monthly)."},
      {q:"The BEST way to use a credit card:",options:["Pay minimum each month","Pay full balance monthly","Keep balance at 90% of limit","Only use for emergencies"],correct:1,explanation:"Paying the full balance monthly avoids interest entirely while building credit history."},
    ]
  },
  {
    id:"q4",title:"Debt Destroyer",category:"debt",icon:"\u2694\uFE0F",
    difficulty:3,xpReward:400,goldReward:250,requiredLevel:3,
    description:"Snowball vs Avalanche \u2014 understand the math and psychology of debt payoff.",
    questions:[
      {q:"Debt Avalanche targets debts in what order?",options:["Smallest balance first","Highest interest rate first","Oldest debt first","Largest balance first"],correct:1,explanation:"Avalanche targets highest-interest debt first \u2014 mathematically optimal."},
      {q:"Debt Snowball prioritizes:",options:["Highest interest rate debts","Largest balances","Smallest balances for quick wins","Most recent debts"],correct:2,explanation:"Snowball pays off smallest balances first, providing psychological wins and momentum."},
      {q:"$500 extra/month. CC $3K@22%, Auto $12K@6%, Student $30K@5%. Avalanche first targets:",options:["Student loan","Auto loan","Credit card","Split equally"],correct:2,explanation:"Avalanche: Credit card at 22% APR is the most expensive debt \u2014 pay it first."},
    ]
  },
  {
    id:"q5",title:"Investment Initiation",category:"investing",icon:"\u{1F4C8}",
    difficulty:3,xpReward:500,goldReward:300,requiredLevel:5,
    description:"Overcome investment fear \u2014 compound interest, index funds, and market cycles.",
    questions:[
      {q:"Rule of 72: How long to double money at 8% annual return?",options:["6 years","9 years","12 years","18 years"],correct:1,explanation:"Rule of 72: 72 / 8 = 9 years to double your money at 8% annual return."},
      {q:"An S&P 500 index fund provides:",options:["Guaranteed 10% returns","Diversified ownership of ~500 large US companies","Protection from all downturns","Always beats actively managed funds"],correct:1,explanation:"S&P 500 index funds give you diversified exposure to 500 large US companies at very low cost."},
      {q:"The stock market drops 25%. Best long-term strategy:",options:["Sell everything immediately","Wait for recovery before investing","Stay invested and consider buying more","Move all money to cash"],correct:2,explanation:"Market downturns are opportunities. Time IN the market beats timing the market. Stay invested."},
    ]
  },
  {
    id:"q6",title:"The 401(k) Decision",category:"retirement",icon:"\u{1F3E6}",
    difficulty:4,xpReward:600,goldReward:400,requiredLevel:8,
    description:"Maximize employer matches and choose Traditional vs Roth for long-term impact.",
    questions:[
      {q:"Employer matches 100% up to 3% of contributions. Salary $60,000. Minimum to get full match:",options:["$600/year","$1,200/year","$1,800/year","$3,600/year"],correct:2,explanation:"$60,000 \u00D7 3% = $1,800/year. This earns you $1,800 in free employer match money!"},
      {q:"Roth 401(k) is BEST when you expect your tax rate to be:",options:["Lower in retirement","Higher in retirement","It doesn't matter","Zero in retirement"],correct:1,explanation:"Roth contributions are post-tax. If rates are higher later, paying taxes now at a lower rate wins."},
      {q:"$500/month, 8% return, 30 years. Approximate final value:",options:["$180,000","$450,000","$680,000","$1,100,000"],correct:2,explanation:"Compound growth: $500/mo \u00D7 30 years at 8% \u2248 $680,000. Start early \u2014 time is the most powerful variable!"},
    ]
  },
  {
    id:"q7",title:"Tax Optimization Tower",category:"taxes",icon:"\u{1F5FC}",
    difficulty:4,xpReward:550,goldReward:350,requiredLevel:10,
    description:"Progressive brackets, deductions vs credits, and HSA triple tax advantage.",
    questions:[
      {q:"You're in the 22% bracket. That means 22% applies to:",options:["All your income","Only dollars above the 12% bracket ceiling","A secret flat amount","Your gross salary only"],correct:1,explanation:"Progressive taxation: only dollars above each threshold are taxed at the higher rate. Your effective rate is much lower than 22%."},
      {q:"$1,000 tax CREDIT vs $1,000 tax DEDUCTION (22% bracket). Which saves more?",options:["Deduction \u2014 reduces income","Credit \u2014 reduces tax directly","They save the same","Depends on filing status"],correct:1,explanation:"Credits reduce tax dollar-for-dollar ($1,000 saved). Deductions reduce taxable income ($220 saved at 22%)."},
      {q:"HSA (Health Savings Account) offers:",options:["Tax-free contributions only","Tax-free growth only","Tax-free withdrawals for medical only","All three: deductible contributions, tax-free growth, tax-free medical withdrawals"],correct:3,explanation:"HSAs have a triple tax advantage \u2014 often called a \u2018stealth IRA.\u2019 One of the best tax-advantaged vehicles available."},
    ]
  },
  {
    id:"q8",title:"Mortgage Mansion",category:"real_estate",icon:"\u{1F3E1}",
    difficulty:5,xpReward:800,goldReward:600,requiredLevel:15,
    description:"Rent vs buy, mortgage mechanics, down payments, PMI and total ownership costs.",
    questions:[
      {q:"Buying a $300,000 home. Traditional down payment to avoid PMI:",options:["3.5% ($10,500)","10% ($30,000)","20% ($60,000)","25% ($75,000)"],correct:2,explanation:"20% down ($60,000) avoids Private Mortgage Insurance (PMI), which adds 0.5\u20131% annually to your cost."},
      {q:"30-year vs 15-year mortgage on the same amount. 30-year has:",options:["Lower monthly payment, more total interest","Higher monthly payment, more total interest","Lower monthly payment, less total interest","Same total interest, different timing"],correct:0,explanation:"30-year = lower monthly payment but you pay roughly 2\u00D7 the home price in total. 15-year costs less overall."},
      {q:"Break-even point for buying vs renting is typically:",options:["1\u20132 years","3\u20134 years","5\u20137 years","10+ years"],correct:2,explanation:"After accounting for closing costs, down payment, and transaction costs, buying typically breaks even in 5\u20137 years."},
    ]
  },
  {
    id:"q9",title:"Insurance Fundamentals",category:"insurance",icon:"\u{1F6E1}\uFE0F",
    difficulty:3,xpReward:350,goldReward:200,requiredLevel:6,
    description:"Life insurance types, disability insurance, health plan trade-offs and coverage needs.",
    questions:[
      {q:"Term life insurance vs whole life insurance \u2014 which is generally recommended?",options:["Whole life \u2014 has cash value","Term life \u2014 lower cost, pure protection","They're equivalent","Depends on income"],correct:1,explanation:"'Buy term, invest the difference' \u2014 term is much cheaper and provides pure death benefit protection."},
      {q:"Health insurance: a high-deductible plan with HSA is best for:",options:["Someone expecting high medical costs","A healthy person with low expected costs","Everyone equally","People over 65"],correct:1,explanation:"High-deductible plans have lower premiums and are HSA-eligible \u2014 ideal for healthy individuals who rarely need care."},
      {q:"Disability insurance typically replaces what percentage of your income?",options:["25\u201340%","60\u201370%","90\u2013100%","It varies by employer only"],correct:1,explanation:"Disability insurance typically replaces 60\u201370% of income if you're unable to work due to illness or injury."},
    ]
  },
  {
    id:"q10",title:"Budgeting Mastery",category:"budgeting",icon:"\u{1F4CA}",
    difficulty:2,xpReward:300,goldReward:175,requiredLevel:3,
    description:"50/30/20 rule, zero-based budgeting, sinking funds and variable income strategies.",
    questions:[
      {q:"The 50/30/20 rule allocates income as:",options:["50% savings, 30% needs, 20% wants","50% needs, 30% wants, 20% savings/debt","50% wants, 30% savings, 20% needs","50% rent, 30% food, 20% fun"],correct:1,explanation:"50% Needs (essentials), 30% Wants (discretionary), 20% Savings/Debt repayment \u2014 a simple beginner framework."},
      {q:"'Pay yourself first' means:",options:["Spend fun money first","Automate savings before anything else","Pay your highest bill first","Pay off debt before living"],correct:1,explanation:"Automate savings transfer on payday \u2014 you live on what remains. You can't spend what you don't see."},
      {q:"Sinking funds are used for:",options:["Emergency expenses","Irregular but predictable expenses (car insurance, gifts)","High-interest debt","Daily groceries"],correct:1,explanation:"Sinking funds save monthly for known future expenses \u2014 divide the annual cost by 12 and set it aside each month."},
    ]
  },
  {
    id:"q11",title:"Credit Score Quest",category:"credit",icon:"\u2B50",
    difficulty:3,xpReward:400,goldReward:250,requiredLevel:4,
    description:"FICO model components: payment history, utilization, length, mix, and inquiries.",
    questions:[
      {q:"Largest factor in your credit score (FICO):",options:["Credit utilization 30%","Payment history 35%","Length of credit history 15%","Credit mix 10%"],correct:1,explanation:"Payment history (35%) is the single biggest factor \u2014 on-time payments are the most important credit behavior."},
      {q:"A 'hard inquiry' on your credit report:",options:["Has no effect","Temporarily lowers your score","Permanently damages your credit","Is caused by checking your own score"],correct:1,explanation:"Hard inquiries from credit applications cause a small temporary dip \u2014 recovers in 6\u201312 months. Soft pulls (checking your own score) don't affect it."},
      {q:"To build credit with no credit history, the best first step is:",options:["Take a large personal loan","Get a secured credit card","Open 5 accounts at once","Become an authorized user on a parent's card"],correct:3,explanation:"Becoming an authorized user on a responsible person's card is low-risk and immediately adds their history to your report."},
    ]
  },
  {
    id:"q12",title:"Financial Independence Quest",category:"investing",icon:"\u{1F525}",
    difficulty:5,xpReward:1000,goldReward:750,requiredLevel:20,
    description:"Calculate your FI number, understand the 4% rule, and plan your FIRE journey.",
    questions:[
      {q:"The Financial Independence 'FI number' formula is:",options:["Annual income \u00D7 10","Annual expenses \u00D7 25","Monthly expenses \u00D7 100","Net worth \u00F7 0.04"],correct:1,explanation:"FI Number = Annual Expenses \u00D7 25 (the inverse of the 4% safe withdrawal rate)."},
      {q:"The 4% safe withdrawal rule means:",options:["You can spend 4% of income in retirement","Withdraw 4% of portfolio annually \u2014 historically sustainable for 30+ years","Invest at least 4% of salary","Pay 4% in taxes on gains"],correct:1,explanation:"Withdrawing 4% annually has a 95%+ success rate over 30 years of historical data. It's the cornerstone of FIRE planning."},
      {q:"You need $60,000/year in retirement. Required portfolio size using 4% rule:",options:["$600,000","$1,000,000","$1,500,000","$2,400,000"],correct:2,explanation:"$60,000 / 0.04 = $1,500,000 required portfolio. When you reach this number, you're theoretically financially independent!"},
    ]
  },
];

export const ACHIEVEMENTS = [
  {id:"first_steps",name:"First Steps",icon:"\u{1F463}",desc:"Complete your first quest",rarity:"common"},
  {id:"emergency_ready",name:"Emergency Ready",icon:"\u{1F6E1}\uFE0F",desc:"Complete Emergency Fund quest",rarity:"rare"},
  {id:"credit_master",name:"Credit Master",icon:"\u{1F4B3}",desc:"Complete Credit Card quest",rarity:"rare"},
  {id:"debt_destroyer",name:"Debt Destroyer",icon:"\u2694\uFE0F",desc:"Complete Debt Destroyer quest",rarity:"epic"},
  {id:"first_investor",name:"First Investor",icon:"\u{1F4C8}",desc:"Complete Investment quest",rarity:"rare"},
  {id:"perfect_score",name:"Perfect Score",icon:"\u2B50",desc:"Answer all questions correctly in a quest",rarity:"epic"},
  {id:"level_5",name:"Rising Star",icon:"\u{1F31F}",desc:"Reach Level 5",rarity:"rare"},
  {id:"level_10",name:"Financial Scholar",icon:"\u{1F393}",desc:"Reach Level 10",rarity:"epic"},
  {id:"level_20",name:"Wealth Builder",icon:"\u{1F48E}",desc:"Reach Level 20",rarity:"legendary"},
  {id:"wealth_1k",name:"First Thousand",icon:"\u{1F4B0}",desc:"Accumulate 1,000 Gold",rarity:"common"},
  {id:"wealth_5k",name:"Gold Hoarder",icon:"\u{1F3C5}",desc:"Accumulate 5,000 Gold",rarity:"rare"},
  {id:"tax_savvy",name:"Tax Savvy",icon:"\u{1F5FC}",desc:"Complete Tax Optimization quest",rarity:"rare"},
  {id:"homeowner",name:"Homeowner",icon:"\u{1F3E1}",desc:"Complete Mortgage Mansion quest",rarity:"epic"},
  {id:"speed_learner",name:"Speed Learner",icon:"\u26A1",desc:"Complete a quest in under 60 seconds",rarity:"rare"},
  {id:"streak_7",name:"Week Warrior",icon:"\u{1F525}",desc:"Maintain a 7-day streak",rarity:"rare"},
  {id:"quest_master",name:"Quest Master",icon:"\u{1F4CB}",desc:"Complete 6 quests",rarity:"epic"},
  {id:"fi_ready",name:"FI Ready",icon:"\u{1F525}",desc:"Complete Financial Independence quest",rarity:"legendary"},
  {id:"insurance_pro",name:"Insurance Pro",icon:"\u{1F6E1}\uFE0F",desc:"Complete Insurance Fundamentals",rarity:"common"},
  {id:"budget_guru",name:"Budget Guru",icon:"\u{1F4CA}",desc:"Complete Budgeting Mastery quest",rarity:"common"},
  {id:"credit_analyst",name:"Credit Analyst",icon:"\u2B50",desc:"Complete Credit Score Quest",rarity:"rare"},
];

export const MINI_GAMES = [
  {id:"compound_calc",name:"Interest Rate Roulette",icon:"\u{1F3B0}",desc:"Visualize compound interest magic \u2014 adjust rate, time, principal",category:"calculation"},
  {id:"budget_balancer",name:"Budget Balancer",icon:"\u2696\uFE0F",desc:"Balance income vs expenses to zero using sliders",category:"budgeting"},
  {id:"debt_payoff",name:"Debt Snowball vs Avalanche",icon:"\u2603\uFE0F",desc:"Compare debt payoff strategies side by side",category:"debt"},
  {id:"stock_simulator",name:"Stock Market Survivor",icon:"\u{1F4CA}",desc:"Survive 10 years of market volatility with discipline",category:"investing"},
  {id:"tax_bracket",name:"Tax Bracket Visualizer",icon:"\u{1F5FC}",desc:"See exactly how progressive taxation works",category:"taxes"},
  {id:"fi_calculator",name:"FI Number Calculator",icon:"\u{1F525}",desc:"Calculate your path to financial independence",category:"investing"},
];

export const SKILL_TREE = {
  earning: {
    label:"Earning Branch", color:"#f59e0b", icon:"\u{1F4BC}",
    desc:"Income optimization and career growth",
    skills:[
      {id:"salary1",name:"Salary Negotiation I",effect:"+5% income",cost:1,requires:null},
      {id:"hustle",name:"Side Hustle",effect:"Unlock freelance quests",cost:1,requires:null},
      {id:"salary2",name:"Salary Negotiation II",effect:"+10% income",cost:2,requires:"salary1"},
      {id:"entrepreneur",name:"Entrepreneurship",effect:"Business income stream",cost:3,requires:"hustle"},
    ]
  },
  saving: {
    label:"Saving Branch", color:"#10b981", icon:"\u{1F3E6}",
    desc:"Efficiency, discipline and tax optimization",
    skills:[
      {id:"frugal1",name:"Frugality I",effect:"-5% expenses",cost:1,requires:null},
      {id:"budget_tools",name:"Budget Tools",effect:"Enhanced analytics",cost:1,requires:null},
      {id:"frugal2",name:"Frugality II",effect:"-10% expenses",cost:2,requires:"frugal1"},
      {id:"tax_eff",name:"Tax Efficiency",effect:"Additional deductions",cost:3,requires:"budget_tools"},
    ]
  },
  investing: {
    label:"Investing Branch", color:"#3b82f6", icon:"\u{1F4C8}",
    desc:"Returns, portfolio strategy and wealth building",
    skills:[
      {id:"market1",name:"Market Knowledge I",effect:"Basic investing",cost:1,requires:null},
      {id:"risk1",name:"Risk Management I",effect:"Optimal allocation",cost:1,requires:null},
      {id:"market2",name:"Market Knowledge II",effect:"Advanced strategies",cost:2,requires:"market1"},
      {id:"compound",name:"Compound Mastery",effect:"+5% investment returns",cost:3,requires:"risk1"},
    ]
  },
};

export const INITIAL_STATE = {
  level:1,xp:0,gold:0,streak:7,skillPoints:3,
  unlockedSkills:[],
  completedQuests:[],achievements:[],
  financialStats:{creditScore:620,netWorth:0,debtLevel:45000,emergencyFund:0,savingsRate:0},
  weeklyProgress:{quests:0,gold:0,achievements:0},
};
