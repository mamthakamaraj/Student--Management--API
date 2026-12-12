
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Student Management REST API is Running!");
});

// 1. Register Student
app.post("/students", async (req, res) => {
    try {
        const { name, email, course, year } = req.body;

        if (!name || !email || !course || !year) {
            return res.status(400).json({
                message: "Please provide all student details"
            });
        }

        const [result] = await db.execute(
            "INSERT INTO students (name, email, course, year) VALUES (?, ?, ?, ?)",
            [name, email, course, year]
        );

        res.status(201).json({
            message: "Student registered successfully",
            id: result.insertId
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. Retrieve All Students
app.get("/students", async (req, res) => {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM students"
        );

        res.json(rows);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Retrieve Student by ID
app.get("/students/:id", async (req, res) => {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. Update Student
app.put("/students/:id", async (req, res) => {
    try {
        const { name, email, course, year } = req.body;

        const [result] = await db.execute(
            "UPDATE students SET name=?, email=?, course=?, year=? WHERE id=?",
            [name, email, course, year, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Delete Student
app.delete("/students/:id", async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM students WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
