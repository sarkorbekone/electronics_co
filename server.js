// VoltKit - simple e-commerce store backend
// Express server: serves the static frontend + a small products API.
// Designed to run on DigitalOcean App Platform (listens on the PORT env var).

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Product catalogue (loaded from data file)
const products = require('./data/products.json');

// Serve all static frontend assets from /public
app.use(express.static(path.join(__dirname, 'public')));

// --- API ---
// Returns the product catalogue as JSON (consumed by products.html)
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Health-check endpoint used by DigitalOcean App Platform
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'voltkit-store' });
});

// --- Clean page routes ---
app.get('/products', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'products.html'));
});
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Start the server only when run directly (so tests can import the app)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`VoltKit store running on port ${PORT}`);
  });
}

module.exports = app;
