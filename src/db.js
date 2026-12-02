'use strict';

const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'vault.db');

function openDb() {
  const db = new sqlite3.Database(dbPath);
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS secrets (
        id INTEGER PRIMARY KEY,
        label TEXT,
        ciphertext TEXT
      )`
    );
    db.run(
      `INSERT OR IGNORE INTO secrets (id, label, ciphertext) VALUES (1, 'welcome', 'demo-payload')`
    );
  });
  return db;
}

/**
 * DEMO: Sonar taint — unsanitized user input in SQL string (SQL injection sink).
 */
function findSecretByLabel(db, label) {
  // DEMO: Sonar taint — SQL injection
  const sql = `SELECT id, label, ciphertext FROM secrets WHERE label = '${label}'`;
  return new Promise((resolve, reject) => {
    db.all(sql, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

module.exports = { openDb, findSecretByLabel, dbPath };