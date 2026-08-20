const express = require("express");
const router = express.Router();

const { pool } = require("../config/db");

// GET all projects
router.get("/", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM projects ORDER BY id ASC"
        );

        res.json(rows);
    } catch (error) {
        console.error("Error fetching projects:", error.message);

        res.status(500).json({
            message: "Failed to fetch projects"
        });
    }
});

module.exports = router;