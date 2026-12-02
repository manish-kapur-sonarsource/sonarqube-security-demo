'use strict';

const express = require('express');
const {
  md5Hash,
  sha1Hash,
  ecbEncrypt,
  ecbDecrypt,
  desCbcEncrypt,
  aesCbcStaticIvEncrypt,
  rc4Encrypt,
} = require('../../config/crypto-weak');
const credentials = require('../../config/credentials');
const runtimeSecrets = require('../../config/runtime-secrets.json');

const router = express.Router();

router.get('/config-leak', (_req, res) => {
  res.json({
    patPrefix: credentials.GITHUB_PAT_DEMO.slice(0, 8),
    dbHost: credentials.DATABASE_URL_WITH_PASSWORD.split('@')[1] || 'hidden',
    runtimeKeysLoaded: Object.keys(runtimeSecrets).length,
  });
});

router.post('/hash', (req, res) => {
  const { text } = req.body || {};
  if (!text) return res.status(400).json({ error: 'text required' });
  res.json({ algorithm: 'md5', digest: md5Hash(String(text)) });
});

router.post('/hash-sha1', (req, res) => {
  const { text } = req.body || {};
  if (!text) return res.status(400).json({ error: 'text required' });
  res.json({ algorithm: 'sha1', digest: sha1Hash(String(text)) });
});

router.post('/encrypt', (req, res) => {
  const { text, key } = req.body || {};
  if (!text || !key) return res.status(400).json({ error: 'text and key required' });
  res.json({ mode: 'aes-128-ecb', ciphertext: ecbEncrypt(String(text), String(key)) });
});

router.post('/encrypt-des', (req, res) => {
  const { text, key } = req.body || {};
  if (!text || !key) return res.status(400).json({ error: 'text and key required' });
  try {
    res.json({ mode: 'des-cbc', ciphertext: desCbcEncrypt(String(text), String(key)) });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

router.post('/encrypt-aes-static-iv', (req, res) => {
  const { text, key } = req.body || {};
  if (!text || !key) return res.status(400).json({ error: 'text and key required' });
  res.json({
    mode: 'aes-256-cbc/static-iv',
    ciphertext: aesCbcStaticIvEncrypt(String(text), String(key)),
  });
});

router.post('/encrypt-rc4', (req, res) => {
  const { text, key } = req.body || {};
  if (!text || !key) return res.status(400).json({ error: 'text and key required' });
  try {
    res.json({ mode: 'rc4', ciphertext: rc4Encrypt(String(text), String(key)) });
  } catch (e) {
    res.status(501).json({ error: 'rc4 disabled in this OpenSSL build', detail: String(e) });
  }
});

router.post('/decrypt', (req, res) => {
  const { ciphertext, key } = req.body || {};
  if (!ciphertext || !key) return res.status(400).json({ error: 'ciphertext and key required' });
  try {
    res.json({ plaintext: ecbDecrypt(String(ciphertext), String(key)) });
  } catch (e) {
    res.status(400).json({ error: 'decrypt failed' });
  }
});

module.exports = router;