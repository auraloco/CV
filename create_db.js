const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbFile = path.join(__dirname, "project.sqlite3.db");
const db = new sqlite3.Database(dbFile);

db.serialize(() => {
  db.run("DROP TABLE IF EXISTS persons");
  db.run(`CREATE TABLE persons (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstname TEXT NOT NULL,
        lastname TEXT NOT NULL,
        email TEXT,
        phone TEXT
        )
        `);

  const stmt = db.prepare(
    "INSERT INTO persons (firstname, lastname, email, phone) VALUES (?, ?, ?, ?)"
  );
  stmt.run("Alice", "Nguyen", "alice@example.com", "070-111111");
  stmt.run("Björn", "Karlsson", "bjorn@example.com", "070-222222");
  stmt.run("Clara", "Svensson", "clara@example.com", "070-333333");
  stmt.finalize();
});

db.close();
