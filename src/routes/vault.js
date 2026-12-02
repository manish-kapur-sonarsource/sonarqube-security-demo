'use strict';

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { ecbDecrypt } = require('../../config/crypto-weak');

const router = express.Router();
const dbPath = path.join(__dirname, '..', '..', 'data', 'vault.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS vault_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      owner_user TEXT NOT NULL,
      entry_name TEXT NOT NULL,
      ciphertext TEXT NOT NULL
    )`
  );
  db.run(
    `INSERT OR IGNORE INTO vault_entries (id, owner_user, entry_name, ciphertext)
     VALUES (101, 'user-100', 'payroll-draft', 'c2VjcmV0LWRlbW8tMTAw')`
  );
  db.run(
    `INSERT OR IGNORE INTO vault_entries (id, owner_user, entry_name, ciphertext)
     VALUES (202, 'user-200', 'acquisition-term-sheet', 'c2VjcmV0LWRlbW8tMjAw')`
  );
});

function listEntriesForUser(userId) {
  const sql = 'SELECT id, owner_user, entry_name FROM vault_entries WHERE owner_user = ?';
  return new Promise((resolve, reject) => {
    db.all(sql, [userId], (err, rows) => (err ? reject(err) : resolve(rows)));
  });
}

function getEntryById(entryId) {
  const sql = 'SELECT id, owner_user, entry_name, ciphertext FROM vault_entries WHERE id = ?';
  return new Promise((resolve, reject) => {
    db.get(sql, [entryId], (err, row) => (err ? reject(err) : resolve(row)));
  });
}

router.get('/', async (req, res) => {
  try {
    const entries = await listEntriesForUser(req.demoUser);
    res.json({ user: req.demoUser, entries });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

router.post('/', (req, res) => {
  const { name, ciphertext } = req.body || {};
  if (!name || !ciphertext) {
    return res.status(400).json({ error: 'name and ciphertext required' });
  }
  const sql =
    'INSERT INTO vault_entries (owner_user, entry_name, ciphertext) VALUES (?, ?, ?)';
  db.run(sql, [req.demoUser, String(name), String(ciphertext)], function onInsert(err) {
    if (err) return res.status(500).json({ error: String(err) });
    res.status(201).json({ id: this.lastID, owner_user: req.demoUser, entry_name: name });
  });
});

/** Detail view for a saved vault entry (used by the vault drawer deep link). */
router.get('/:entryId', async (req, res) => {
  const entryId = Number.parseInt(req.params.entryId, 10);
  if (!Number.isFinite(entryId)) {
    return res.status(400).json({ error: 'invalid entryId' });
  }
  try {
    const row = await getEntryById(entryId);
    if (!row) return res.status(404).json({ error: 'not found' });
    const key = (req.query.key && String(req.query.key)) || 'demo-key-16b';
    let plaintext = null;
    try {
      plaintext = ecbDecrypt(row.ciphertext, key);
    } catch (_e) {
      plaintext = null;
    }
    res.json({
      id: row.id,
      owner_user: row.owner_user,
      entry_name: row.entry_name,
      ciphertext: row.ciphertext,
      plaintext,
    });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

module.exports = router;