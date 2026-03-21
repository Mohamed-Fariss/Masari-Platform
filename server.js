const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
// Serve static files from the root directory
app.use(express.static(path.join(__dirname)));

// Database setup
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        // Create users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            level TEXT NOT NULL,
            track TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) {
                console.error('Error creating table', err.message);
            } else {
                console.log('Users table ready.');
            }
        });
    }
});

// Routes
// Login/Register user API
app.post('/api/login', (req, res) => {
    const { name, level, track } = req.body;
    
    // Validation
    if (!name || !level) {
        return res.status(400).json({ error: 'الاسم والمستوى الدراسي مطلوبان (Name and Level are required)' });
    }

    const insertQuery = `INSERT INTO users (name, level, track) VALUES (?, ?, ?)`;
    db.run(insertQuery, [name, level, track], function(err) {
        if (err) {
            console.error('Error inserting user', err.message);
            return res.status(500).json({ error: 'Failed to register user.' });
        }
        res.status(201).json({ 
            message: 'تم تسجيل الدخول بنجاح! (Login successful!)', 
            userId: this.lastID 
        });
    });
});

// Fallback to index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
