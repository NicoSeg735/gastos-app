/**
 * Simulates an async operation delay for testing loading states
 * @param {number} milliseconds - Number of milliseconds to delay (default: 2000)
 * @returns {Promise<void>}
 */
export const simulateDelay = (milliseconds = 2000) => {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
};
