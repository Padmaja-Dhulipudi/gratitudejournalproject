app.post("/add-entry", (req, res) => {
    const { user_id, day_number, gratitude_text } = req.body;
    const query = "INSERT INTO JournalEntries (user_id, day_number, entry_date, gratitude_text) VALUES (?, ?, CURDATE(), ?)";
    db.query(query, [user_id, day_number, gratitude_text], (err) => {
        if (err) throw err;
        res.json({ message: "Entry added successfully!" });
    });
});

app.get("/entries/:user_id/:day_number", (req, res) => {
    const { user_id, day_number } = req.params;
    db.query("SELECT * FROM JournalEntries WHERE user_id = ? AND day_number = ?", [user_id, day_number], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});
