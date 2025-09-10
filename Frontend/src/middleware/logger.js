// src/middleware/logger.js

import { logEvent } from './preLogger';

// Safe wrapper so the app never crashes if logging fails
export default function log(action, payload = {}) {
  try {
    if (typeof logEvent === 'function') {
      logEvent(action, payload);
    } else {
      throw new Error('logEvent not available');
    }
  } catch (err) {
    console.warn('Logger fallback used:', err.message);
    const logs = JSON.parse(localStorage.getItem('app_logs') || '[]');
    logs.push({ ts: new Date().toISOString(), action, payload });
    localStorage.setItem('app_logs', JSON.stringify(logs));
  }
}
