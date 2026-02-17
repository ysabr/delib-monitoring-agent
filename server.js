// server.js
const app = require('./src/app');
const { port } = require('./src/config/config');

app.listen(port, () => {
  console.log(`Monitoring agent running on port ${port}`);
});

