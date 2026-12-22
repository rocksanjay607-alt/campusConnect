const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// MIDDLEWARE

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// FRONTEND

app.use(express.static(__dirname));

// DATABASE CONNECTION

const db = new sqlite3.Database('./campusconnect.db', (err) => {

    if (err) {
        console.log('Database error:', err.message);
    } else {
        console.log('SQLite Database Connected!');
    }

});

// CREATE TABLE

db.run(`
    CREATE TABLE IF NOT EXISTS registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        college TEXT NOT NULL,
        event_name TEXT NOT NULL
    )
`, (err) => {

    if (err) {
        console.log('Table error:', err.message);
    } else {
        console.log('Registration table ready!');
    }

});


// TEST API

app.get('/api/test', (req, res) => {

    res.json({
        message: 'CampusConnect Backend Working!'
    });

});


// STUDENT REGISTRATION API

app.post('/api/register', (req, res) => {

    const { name, college, email, event_name } = req.body;

    if (!name || !college || !email || !event_name) {

        return res.status(400).json({
            message: 'Please fill all fields!'
        });

    }

    const sql = `
        INSERT INTO registrations
        (name, email, college, event_name)
        VALUES (?, ?, ?, ?)
    `;

    db.run(sql, [name, email, college, event_name], function(err) {

        if (err) {

            console.log('Registration error:', err.message);

            return res.status(500).json({
                message: 'Database error!'
            });

        }

        res.json({
            message: 'Student details saved successfully!',
            registrationId: this.lastID
        });

    });

});


// VIEW REGISTRATIONS

app.get('/api/registrations', (req, res) => {

    db.all(
        'SELECT * FROM registrations ORDER BY id DESC',
        [],
        (err, rows) => {

            if (err) {

                return res.status(500).json({
                    message: err.message
                });

            }

            res.json(rows);

        }
    );

});


// START SERVER

app.listen(PORT, '0.0.0.0', () => {
    console.log("Server running at http://localhost:" + PORT);
});