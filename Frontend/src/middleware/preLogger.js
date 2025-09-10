// src/middleware/preLogger.js

// Replace this with your real pre-test logger
function logEvent(action, payload) {
  console.log("PreLogger:", action, payload);
}

// Export as *named* so logger.js can import it correctly
export { logEvent };
