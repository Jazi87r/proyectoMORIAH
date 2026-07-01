import pool from "../db/index.js";

export const getpersonas = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM persona");
    
    // Display data in terminal
    console.log("Personas from database:");
    console.log(result.rows);
    
    // You still need to send a response to the client
    res.status(200).json({ message: "Data logged to terminal", count: result.rows.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to retrieve personas" });
  }
};