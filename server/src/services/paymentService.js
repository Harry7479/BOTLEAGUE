/**
 * Mock Payment Service simulating ticket and team registration transactions.
 */
const processPayment = async (amount, paymentMethodId) => {
  console.log(`[PAYMENT] Processing mock transaction of ${amount} INR using method: ${paymentMethodId}`);
  
  // Simulate payment processing latency
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    success: true,
    transactionId: `tx_botleague_${Math.random().toString(36).substr(2, 9)}`,
    amount: amount,
    status: 'succeeded',
    paidAt: new Date(),
  };
};

module.exports = {
  processPayment,
};
