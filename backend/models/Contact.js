const { db } = require('../config/database');

class Contact {
  static create(contactData) {
    return new Promise((resolve, reject) => {
      const { name, email, phone } = contactData;
      const stmt = db.prepare('INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)');
      
      stmt.run([name, email, phone], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, name, email, phone });
        }
      });
      stmt.finalize();
    });
  }

  static getAll(limit = 5, offset = 0) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM contacts ORDER BY created_at DESC LIMIT ? OFFSET ?',
        [limit, offset],
        (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
        }
      );
    });
  }

  static getCount() {
    return new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM contacts', (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row.count);
        }
      });
    });
  }

  static delete(id) {
    return new Promise((resolve, reject) => {
      const stmt = db.prepare('DELETE FROM contacts WHERE id = ?');
      
      stmt.run([id], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ deletedCount: this.changes });
        }
      });
      stmt.finalize();
    });
  }
}

module.exports = Contact;