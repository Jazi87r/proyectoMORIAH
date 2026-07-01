
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import pg from "pg";
import authroutes from "./backend/routes/authroutes.js";
import personasroutes from "./backend/routes/personasroutes.js";
import pool from "./backend/db/index.js";




const app = express();
const port = 3000;

// __dirname workaround for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set EJS as the view engine
app.set("view engine", "ejs");

// Middleware to parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "frontend" , "public" )));

// Set the views directory, where EJS templates are located
app.set("views", path.join(__dirname, "frontend", "ejs"));

//routes
app.use("/", authroutes);
app.use("/personas", personasroutes);

//test the connection
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB connection failed" });
  }
});





//
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

console.log("DB_HOST:", process.env.DB_HOST);



