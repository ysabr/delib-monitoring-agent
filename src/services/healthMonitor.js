// src/services/healthMonitor.js
const axios = require('axios');
const { sendToTeams } = require('./teamsClient');

function createHealthMonitor({ name, url, intervalMs }) {
  // 'up' or 'down' – start at 'up' like your original code
  let status = 'up';

  async function checkOnce() {
    if (!url) {
      console.warn(`[Health][${name}] No URL configured; skipping checks.`);
      return;
    }

    try {
      const res = await axios.get(url, { timeout: 5000 });
      const ok = res.status >= 200 && res.status < 400;

      if (ok) {
        console.log(`[Health] ${name} OK`);
        if (status === 'down') {
          status = 'up';
          await sendToTeams(`✅ ${name} back UP: ${url}`);
        } else {
          status = 'up';
        }
      } else {
        console.warn(`[Health] ${name} non-OK status:`, res.status);
        if (status !== 'down') {
          status = 'down';
          await sendToTeams(
            `🚨 ${name} DOWN (non-2xx/3xx)\nURL: ${url}\nStatus: ${res.status}`
          );
        }
      }
    } catch (err) {
      console.error(`[Health] ${name} error:`, err.message);
      if (status !== 'down') {
        status = 'down';
        await sendToTeams(
          `🚨 ${name} seems DOWN\nURL: ${url}\nError: ${err.message}`
        );
      }
    }
  }

  function start() {
    if (!url) {
      console.warn(`[Health] ${name} checks disabled; no URL set.`);
      return null;
    }

    console.log(
      `[Health] ${name} checks enabled for ${url} every ${intervalMs}ms`
    );

    // Optional: run one check immediately on startup
    checkOnce().catch((err) =>
      console.error(`[Health] ${name} initial check failed:`, err.message)
    );

    return setInterval(checkOnce, intervalMs);
  }

  return { start, checkOnce };
}

module.exports = { createHealthMonitor };

