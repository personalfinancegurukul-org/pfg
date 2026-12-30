/** Money the Indian way: 100000 becomes ₹1,00,000. */
export const rupees = (amount: number) => (amount < 0 ? '−₹' : '₹') + Math.abs(amount).toLocaleString('en-IN')
