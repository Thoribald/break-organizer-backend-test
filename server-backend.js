const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database('./break-timer.db', (err) => {
    if (err) {
        console.error('Error opening database:', err);
    } else {
        console.log('Connected to SQLite database');
        initDatabase();
    }
});

// Initialize database tables
function initDatabase() {
    // Create timers table
    db.run(`CREATE TABLE IF NOT EXISTS timers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        department TEXT NOT NULL UNIQUE,
        start_time INTEGER NOT NULL,
        end_time INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating timers table:', err);
        }
    });

    // Create passwords table, then insert default passwords
    db.run(`CREATE TABLE IF NOT EXISTS passwords (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        department TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        color TEXT NOT NULL
    )`, (err) => {
        if (err) {
            console.error('Error creating passwords table:', err);
            return;
        }

        // Insert default passwords if table is empty
        db.get('SELECT COUNT(*) as count FROM passwords', (err, row) => {
            if (err) {
                console.error('Error checking passwords table:', err);
                return;
            }

            if (row && row.count === 0) {
                const defaultPasswords = [
                    { dept: 'Support', pwd: 'c3VwcG9ydC0xMjM=', color: '#4CAF50' },
                    { dept: 'Service', pwd: 'c2VydmljZS0xMjM=', color: '#9C27B0' },
                    { dept: 'Auszubildende', pwd: 'YXp1YmktMTIz', color: '#FF5722' },
                    { dept: 'Praktikanten (m/w/d)', pwd: 'cHJha3RpLTEyMw==', color: '#795548' }
                ];

                const stmt = db.prepare('INSERT INTO passwords (department, password, color) VALUES (?, ?, ?)');
                defaultPasswords.forEach(p => stmt.run(p.dept, p.pwd, p.color));
                stmt.finalize();
                console.log('Default passwords inserted');
            } else {
                console.log('Passwords already exist in database');
            }
        });
    });
}

// API Endpoints

// Get all departments with passwords and colors
app.get('/api/departments', (req, res) => {
    db.all('SELECT department, password, color FROM passwords', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            const departments = {};
            rows.forEach(row => {
                departments[row.department] = {
                    password: row.password,
                    color: row.color
                };
            });
            res.json(departments);
        }
    });
});

// Get all active timers
app.get('/api/timers', (req, res) => {
    const now = Date.now();
    // Delete expired timers
    db.run('DELETE FROM timers WHERE end_time <= ?', [now], (err) => {
        if (err) console.error('Error deleting expired timers:', err);

        // Get remaining active timers
        db.all('SELECT department, start_time, end_time FROM timers WHERE end_time > ?', [now], (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                const timers = {};
                rows.forEach(row => {
                    timers[row.department] = {
                        startTime: row.start_time,
                        endTime: row.end_time
                    };
                });
                res.json(timers);
            }
        });
    });
});

// Start a timer
app.post('/api/timers', (req, res) => {
    const { department, startTime, endTime } = req.body;

    if (!department || !startTime || !endTime) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    db.run(
        'INSERT OR REPLACE INTO timers (department, start_time, end_time) VALUES (?, ?, ?)',
        [department, startTime, endTime],
        (err) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ success: true, department, startTime, endTime });
            }
        }
    );
});

// Cancel a timer
app.delete('/api/timers/:department', (req, res) => {
    const department = decodeURIComponent(req.params.department);

    db.run('DELETE FROM timers WHERE department = ?', [department], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (this.changes === 0) {
            res.status(404).json({ error: 'Timer not found' });
        } else {
            res.json({ success: true, department });
        }
    });
});

// Update password (admin only)
app.put('/api/passwords/:department', (req, res) => {
    const department = decodeURIComponent(req.params.department);
    const { password, masterPassword } = req.body;

    // Verify master password (Base64 encoded "master-123" = "bWFzdGVyLTEyMw==")
    if (masterPassword !== 'bWFzdGVyLTEyMw==') {
        return res.status(403).json({ error: 'Invalid master password' });
    }

    db.run(
        'UPDATE passwords SET password = ? WHERE department = ?',
        [password, department],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else if (this.changes === 0) {
                res.status(404).json({ error: 'Department not found' });
            } else {
                res.json({ success: true, department });
            }
        }
    );
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Break-Timer Backend is ready!');
});

// Cleanup on exit
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err);
        }
        console.log('Database connection closed');
        process.exit(0);
    });
});
