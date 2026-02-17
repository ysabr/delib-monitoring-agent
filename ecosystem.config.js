// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'delib-monitoring-agent',
      script: './server.js',
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};

