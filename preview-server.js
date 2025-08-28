const express = require('express');
const path = require('path');
const cors = require('cors');
const chalk = require('chalk');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));
app.use('/assets', express.static(path.join(__dirname, 'src/themes/custom/assets')));

// Theme configuration endpoint
app.get('/api/theme-config', (req, res) => {
  try {
    const config = JSON.parse(fs.readFileSync('./theme.config.json', 'utf8'));
    res.json(config);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load theme configuration' });
  }
});

// Mock API endpoints for preview
app.get('/api/products', (req, res) => {
  const products = require('./preview/mock-data/products.json');
  res.json(products);
});

app.get('/api/categories', (req, res) => {
  const categories = require('./preview/mock-data/categories.json');
  res.json(categories);
});

app.get('/api/cart', (req, res) => {
  const cart = require('./preview/mock-data/cart.json');
  res.json(cart);
});

app.get('/api/user', (req, res) => {
  const user = require('./preview/mock-data/user.json');
  res.json(user);
});

app.get('/api/settings', (req, res) => {
  const settings = require('./preview/mock-data/settings.json');
  res.json(settings);
});

// Component preview data
app.get('/api/preview/:component', (req, res) => {
  const { component } = req.params;
  try {
    const data = require(`./preview/mock-data/components/${component}.json`);
    res.json(data);
  } catch (error) {
    res.status(404).json({ error: `No preview data found for ${component}` });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Catch all - serve index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(chalk.red('Error:'), err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(chalk.green.bold(`
╔════════════════════════════════════════════╗
║                                            ║
║   Theme Preview Server                     ║
║                                            ║
║   ${chalk.cyan(`http://localhost:${PORT}`)}              ║
║                                            ║
║   API Endpoints:                           ║
║   • /api/theme-config                      ║
║   • /api/products                          ║
║   • /api/categories                        ║
║   • /api/cart                              ║
║   • /api/user                              ║
║   • /api/preview/:component                ║
║                                            ║
║   ${chalk.yellow('Press Ctrl+C to stop')}                    ║
║                                            ║
╚════════════════════════════════════════════╝
  `));
});