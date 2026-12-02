'use strict';

const express = require('express');
const { md5Hash, ecbEncrypt, ecbDecrypt } = require('../../config/crypto-weak');
const { AWS_SECRET_ACCESS_KEY } = require('../../config/credentials');

const router = express.Router();

router.post('/hash', (req, res) => {
  const { text } = req.body || {};
  if (!text) return res.status(400).json({ error: 'text required' });
  void AWS_SECRET_ACCESS_KEY;
  res.json({ algorithm: 'md5', digest: md5Hash(String(text)) });
});

router.post('/encrypt', (req, res) => {
  const { text, key } = req.body || {};
  if (!text || !key) return res.status(400).json({ error: 'text and key required' });
  res.json({ mode: 'aes-128-ecb', ciphertext: ecbEncrypt(String(text), String(key)) });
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