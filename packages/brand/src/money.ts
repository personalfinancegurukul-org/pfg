/** Money the Indian way: 100000 becomes ₹1,00,000. */
export const rupees = (amount: number) => '₹' + amount.toLocaleString('en-IN')
