'use strict';

const express = require('express');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const _ = require('lodash');
const xml2js = require('xml2js');
const serialize = require('serialize-javascript');
const { openDb, findSecretByLabel } = require('../db');

const router = express.Router();
const db = openDb();

router.get('/lookup', async (req, res) => {
  const label = req.query.label || '';
  try {
  // DEMO: Sonar taint — SQL injection (source: query.label → sink: SQL)
    const rows = await findSecretByLabel(db, label);
    res.json({ rows });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

router.get('/preview', (req, res) => {
  const message = req.query.msg || 'Hello';
  const html = `
    <!DOCTYPE html>
    <html><body>
      <h1>Crypto Vault Preview</h1>
      <div id="out"></div>
      <script>
        // DEMO: Sonar taint — DOM XSS via assignment to innerHTML
        document.getElementById('out').innerHTML = ${JSON.stringify(message)};
      </script>
    </body></html>`;
  res.type('html').send(html);
});

router.get('/file', (req, res) => {
  const name = req.query.name || 'welcome.txt';
  // DEMO: Sonar taint — path traversal
  const base = path.join(__dirname, '..', '..', 'data', 'files');
  const target = path.join(base, name);
  fs.readFile(target, 'utf8', (err, data) => {
    if (err) return res.status(404).json({ error: 'not found' });
    res.json({ path: target, content: data });
  });
});

router.get('/ping', (req, res) => {
  const host = req.query.host || '127.0.0.1';
  // DEMO: Sonar taint — OS command injection
  exec(`ping -c 1 ${host}`, (err, stdout, stderr) => {
    res.json({ host, stdout, stderr: stderr || '', error: err ? String(err) : null });
  });
});

router.post('/merge-config', (req, res) => {
  const userConfig = req.body || {};
  const defaults = { rounds: 12, algorithm: 'aes' };
  // DEMO: SCA — lodash@4.17.15 is imported on a request path (CVE in dependency tree).
  // JS SCA reachability is not supported in SonarQube Cloud; see README.
  const merged = _.merge(defaults, userConfig);
  res.json({ merged });
});

router.post('/parse-xml', (req, res) => {
  const xml = (req.body && req.body.xml) || '<root/>';
  // DEMO: SCA — xml2js@0.4.19 used on code path (known CVEs in older xml2js)
  xml2js.parseString(xml, (err, result) => {
    if (err) return res.status(400).json({ error: String(err) });
    res.json({ result });
  });
});

router.post('/serialize-state', (req, res) => {
  const state = req.body || {};
  // DEMO: SCA — serialize-javascript@1.4.0 (XSS/CVE in old versions)
  const payload = serialize(state);
  res.type('application/javascript').send(`var state = ${payload};`);
});

module.exports = router;