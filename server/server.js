const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

/* ================= DB ================= */

const db = new sqlite3.Database("./bookings.db");

db.run(`
CREATE TABLE IF NOT EXISTS bookings(
id INTEGER PRIMARY KEY AUTOINCREMENT,
date TEXT,
time TEXT,
name TEXT,
lastname TEXT,
email TEXT,
status TEXT
)`);

/* ================= RESERVAR ================= */

app.post("/book", (req, res) => {

  const { date, time, name, lastname, email } = req.body;

  db.run(
    `INSERT INTO bookings (date, time, name, lastname, email, status)
     VALUES (?,?,?,?,?,?)`,
    [ date, time, name, lastname, email, "pending" ],
    (err) => {
      if(err){
        console.log(err);
        return res.status(500).send("Error");
      }
      res.json({ ok: true });
    }
  );

});

/* ================= OBTENER RESERVAS ================= */

app.get("/bookings",(req,res)=>{
  db.all("SELECT * FROM bookings",[],(e,r)=>res.json(r));
});

/* ================= CONFIRMAR ================= */

app.post("/confirm/:id",(req,res)=>{
  db.run("UPDATE bookings SET status='confirmed' WHERE id=?",[req.params.id]);
  res.json({ok:true});
});

/* ================= START ================= */

app.listen(3000,()=>console.log("Servidor listo en 3000"));

