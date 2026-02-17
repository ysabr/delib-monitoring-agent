// src/app.js
const express = require('express');

const gitlabRoutes = require('./routes/gitlab');
const eventsRoutes = require('./routes/events');
const healthRoutes = require('./routes/health');

const { frontendMonitor } = require('./monitors/frontendMonitor');
const { backendMonitor } = require('./monitors/backendMonitor');

const app = express();

app.use(express.json());

// Routes
app.use(gitlabRoutes);
app.use(eventsRoutes);
app.use(healthRoutes);

// Start periodic checks
frontendMonitor.start();
backendMonitor.start();

module.exports = app;

