'use strict';

const express = require('express');
const path = require('path');
const cryptoRoutes = require('./routes/crypto');
const vulnRoutes = require('./routes/vulnerable');
const vaultRoutes = require('./routes/vault');
const { attachDemoUser } = require('./middleware/demo-user');

const app = express();
const PORT = process.env.PORT || 3847;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'sonarqube-security-demo' });
});

app.use('/api/crypto', cryptoRoutes);
app.use('/api/vuln', vulnRoutes);
app.use('/api/vault', attachDemoUser, vaultRoutes);

app.listen(PORT, () => {
  console.log(`Crypto Vault demo listening on http://127.0.0.1:${PORT}`);
});