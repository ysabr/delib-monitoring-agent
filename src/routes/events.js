// src/routes/events.js
const express = require('express');
const router = express.Router();

const { sendToTeams } = require('../services/teamsClient');
const { agentName } = require('../config/config');

// POST /deploy-success
router.post('/deploy-success', async (req, res) => {
  console.log('[Deploy] Success event received');
  const env = (req.body && req.body.env) || 'unknown env';

  const text =
    `✅ [${agentName}] Deploy succeeded\n` +
    `Environment: ${env}`;

  await sendToTeams(text);
  res.status(200).send('OK');
});

// POST /app-error
router.post('/app-error', async (req, res) => {
  console.log('[App Error] Event received');
  const { source, level, message, stack, env } = req.body || {};

  const text =
    '🔥 Application error detected\n' +
    `Agent: ${agentName}\n` +
    (env ? `Environment: ${env}\n` : '') +
    `Source: ${source || 'unknown'}\n` +
    `Level: ${level || 'error'}\n` +
    `Message: ${message || 'no message'}\n` +
    (stack ? `Stack (truncated): ${String(stack).substring(0, 400)}...` : '');

  await sendToTeams(text);
  res.status(200).send('OK');
});

module.exports = router;

