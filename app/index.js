
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'OK',
    message: 'CI/CD Demo App is running!',
    version: process.env.APP_VERSION || '1.0.0',
    environment: process.env.ENV || 'development'
  });
});

// Secret fetch simulation (in real pipeline, fetched from Vault)
app.get('/config', (req, res) => {
  res.json({
    db_host: process.env.DB_HOST || 'not-set',
    db_user: process.env.DB_USER || 'not-set',
    message: 'In production, these values are injected securely via HashiCorp Vault'
  });
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
