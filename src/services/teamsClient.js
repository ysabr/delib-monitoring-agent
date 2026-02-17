// src/services/teamsClient.js
const axios = require('axios');
const { teamsWebhookUrl } = require('../config/config');

async function sendToTeams(text) {
  if (!teamsWebhookUrl) {
    console.error('[Teams] No TEAMS_WEBHOOK_URL configured.');
    return;
  }

  try {
    await axios.post(teamsWebhookUrl, { text });
    console.log(
      '[Teams] Sent:',
      text.replace(/\s+/g, ' ').slice(0, 120) + '...'
    );
  } catch (err) {
    console.error(
      '[Teams] Error sending:',
      err.response ? err.response.data : err.message
    );
  }
}

module.exports = { sendToTeams };

