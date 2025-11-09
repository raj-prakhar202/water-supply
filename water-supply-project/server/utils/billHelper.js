// server/utils/billHelper.js
export function calculateBillAmount(consumption) {
  const amount = (parseFloat(consumption) / 1000) * 5; // ₹5 per 1000 litres
  return Math.round(amount * 100) / 100; // 2 decimal places
}
