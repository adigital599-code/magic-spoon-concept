export const SITE = 'https://nuvo-concept.vercel.app'
// slug, label, title, t1, d1, t2, d2, extra points for the detail page
const f = (slug, label, title, t1, d1, t2, d2, bg) => ({ slug, label, title, t1, d1, t2, d2, bg })
export const FEATURES = [
  f('accounts', 'Overview', 'Your money, all in one place', 'Every account, one view', 'Cards, savings and currencies side by side.', 'Salary sorted for you', 'Split each payday into bills, savings and spending.', 'sky'),
  f('payments', 'Payments', 'Send money like a message', 'Pick, type, send', 'Choose a contact, enter an amount, done.', 'Split bills in two taps', 'Share dinner or rent without the maths.', 'stone'),
  f('currencies', 'Multi-currency', 'Spend like a local, anywhere', 'Hold many currencies', 'Keep dollars, euros and more in one account.', 'Exchange in seconds', 'See the rate and any fee before you swap.', 'olive'),
  f('cards', 'Cards & rewards', 'Cards that work as hard as you', 'Virtual cards in a tap', 'Create one for online shopping or a single use.', 'Points on every purchase', 'Turn spending into flights, stays or cashback.', 'stone'),
  f('savings', 'Savings', 'Savings that grow on autopilot', 'Goals with round-ups', 'Spare change from every purchase goes to your goal.', 'Interest paid daily', 'Watch your savings grow every single day.', 'sky'),
  f('budgeting', 'Budgeting', 'Know where every dollar goes', 'Smart categories', 'Spending is sorted automatically as you pay.', 'Budgets that nudge you', 'Get a heads-up before you overspend.', 'olive'),
  f('investing', 'Investing', 'Invest with what you have', 'Stocks and ETFs in a few taps', 'Build a portfolio from your phone. Capital at risk.', 'Track it all live', 'See performance next to your everyday money.', 'stone'),
]
export const PLANS = [
  { name: 'Standard', m: '$0', y: '$0', num: '1204', tag: 'Everything you need to start.', perks: ['Free account and debit card', 'Spend abroad at a clear rate', 'Free transfers to friends', 'Budgeting and analytics'] },
  { name: 'Plus', m: '$3.99', y: '$39.99', num: '3381', tag: 'More room to spend and save.', perks: ['Everything in Standard', 'Higher exchange allowance', 'Purchase protection', 'Priority in-app support'] },
  { name: 'Premium', m: '$7.99', y: '$79.99', num: '5520', tag: 'For people who travel and invest.', perks: ['Everything in Plus', 'Travel insurance included', 'Higher savings interest', 'Extra reward points'] },
  { name: 'Metal', m: '$14.99', y: '$149.99', num: '0937', tag: 'Our best perks, in solid metal.', perks: ['Everything in Premium', 'Airport lounge passes', 'Cashback on card spend', 'Dedicated support line'] },
]
// Placeholder reviews for the design, labelled as samples on the page
export const QUOTES = [
  ['Splitting rent used to take an evening. Now it takes ten seconds.', 'I set up a shared pot with my flatmates and everyone pays their part straight from the app. No spreadsheets, no awkward reminders, and we always know who has paid.', 'Student · Standard', 'Ayesha Malik'],
  ['Lost my card at the airport and froze it before I reached the gate.', 'One tap and it was locked. A new virtual card was ready before I boarded, so I could keep paying for things on the trip without missing a beat.', 'Shop owner · Metal', 'Daniel Okafor'],
  ['I get paid in three currencies and finally see the rate before I swap.', 'Clients pay me in dollars, euros and pounds. Everything lands in one place, and I can see exactly what I will get before I move a single cent.', 'Freelancer · Premium', 'Sofia Romero'],
  ['The round-ups paid for my holiday without me even noticing.', 'Every coffee and bus ticket rounded up into my travel goal. By summer the trip was covered and I had not changed a thing about how I spend.', 'Nurse · Plus', 'Hamza Qureshi'],
  ['Payday sorts itself into bills, savings and spending.', 'The moment my salary lands it is split exactly how I planned. Bills are covered, savings grow, and what is left is mine to enjoy without guilt.', 'Engineer · Standard', 'Mei Lin Tan'],
]
export const FAQ = [
  ['Is my money safe?', 'Yes. Balances are held with [PARTNER BANK] and protected up to [AMOUNT]. Every login and payment is encrypted, and you can freeze your card in one tap.', 'safe secure security protect freeze fraud encrypt'],
  ['How long does sign-up take?', 'Most people are set up in a few minutes. You need your phone, a photo ID and a quick selfie.', 'sign signup open join register start id selfie long'],
  ['Any hidden fees?', 'None. Every fee shows up before you confirm a payment or an exchange.', 'fee fees cost charge price hidden free'],
  ['Can I use my card abroad?', 'Anywhere cards are accepted. You pay in local currency and see the rate first.', 'abroad travel country currency exchange rate foreign holiday'],
  ['How do I move my salary?', 'Share your account details with your employer from the app, then split each payday into bills, savings and spending.', 'salary pay payday wage employer income'],
  ['Can I change my plan?', 'Any time, right in the app. The change starts from your next billing date.', 'plan upgrade downgrade premium plus metal standard change'],
]
export const FOOT = [
  ['Personal', [['Accounts', '/personal/accounts'], ['Cards', '/personal/cards'], ['Savings', '/personal/savings'], ['Investing', '/personal/investing']]],
  ['Business', [['Business account', '/business'], ['Payments', '/business#payments'], ['Expenses', '/business#expenses']]],
  ['Company', [['About', '/about'], ['Careers', '/careers'], ['Press', '/press']]],
  ['Help', [['Help centre', '/help'], ['Security', '/security'], ['Report fraud', '/report-fraud']]],
]
