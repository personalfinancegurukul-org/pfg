// In its own file so that the browser doesn't load every article with it
// Each group: [short name on its button, name above its guides]
export const GROUPS = {
  start: ['Start here', 'Start here'],
  habits: ['Saving', 'Salary and saving'],
  bank: ['Bank and UPI', 'Bank and UPI'],
  safe: ['Fraud', 'Stay safe from fraud'],
  family: ['Family', 'Family and nominees'],
  insurance: ['Insurance', 'Insurance'],
  loans: ['Loans', 'Cards and loans'],
  retire: ['Retirement', 'PF, pension and retirement'],
  invest: ['Investing', 'Investing and old money'],
  tax: ['Tax', 'Salary slip and tax'],
  home: ['Home', 'Buying a home'],
  schemes: ['Schemes', 'Government schemes'],
} as const
export type Group = keyof typeof GROUPS
