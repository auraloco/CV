const express = require(`express`);
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const port = 8080;
const app = express();

app.use(express.static(path.join(__dirname, "public")));

const dbFile = path.join(__dirname, "project.sqlite3.db");
const db = new sqlite3.Database(dbFile, (err) => {
  if (err) console.error("DB open error:", err.message);
  else console.log("Connected to DB:", dbFile);
});

app.get("/", (req, res) => {
  res.send(`
        <h1>Workshop Project</h1>
        <ul>
        <li><a href="/cv">/a></li>
        <li><a href="/rawpersons">/rawpersons</a></li>
        <li><a href="/listpersons">/listpersons</a></li>
        </ul>
        `);
});

app.get(`/cv`, (req, res) => {
  res.sendFile(path.join(__dirname, "views", "cv.html"));
});

app.get("/rawpersons", (req, res) => {
  db.all("SELECT * FROM persons", [], (err, rows) => {
    if (err) {
      res.status(500).send("Database error");
    } else {
      res.json(rows);
    }
  });
});

app.get("/listpersons", (req, res) => {
  db.all("SELECT * FROM persons", [], (err, rows) => {
    if (err) {
      res.status(500).send("Database error");
    } else {
      let html = "<h1>Persons</h1><ul>";
      rows.forEach((p) => {
        html += `<li>${p.firstname} ${p.lastname} - ${p.email}</li>`;
      });
      html += "</ul>";
      res.send(html);
    }
  });
});

app.listen(port, () => {
  console.log(`Server up and running on http://localhost:${port}...`);
});
