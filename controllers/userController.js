const db = require("../config/db");

// GET semua user
exports.getUsers = (req, res) => {
    const q = "SELECT * FROM users";
    db.query(q, (err, results) => {
        if (err) return res.status(500).json({ message: "Gagal ambil data" });
        res.json(results);
    });
};

// POST tambah user
exports.addUser = (req, res) => {
    const { name, email } = req.body;

    const q = "INSERT INTO users(name, email) VALUES (?, ?)";
    db.query(q, [name, email], (err, result) => {
        if (err) return res.status(500).json({ message: "Gagal tambah user" });
        res.json({ message: "User berhasil ditambahkan", userId: result.insertId });
    });
};
