const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
const PORT = 5000;
const multer = require("multer");
const path = require("path");

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

const storage = multer.diskStorage({
    destination: "./uploads/",
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage
});

app.get("/", (req, res) => {
    res.send("Backend Server Running Successfully 🚀");
});

app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await pool.query(
            "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
            [name, email, hashedPassword]
        );

        res.json({
            message: "User Registered Successfully",
            user: newUser.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Registration Failed"
        });
    }
});
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (user.rows.length === 0) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.rows[0].password
        );

        if (!validPassword) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        res.json({
            message: "Login Successful",
            user: user.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Login Failed"
        });
    }
});

const { exec } = require("child_process");

app.post("/upload", upload.single("pitchdeck"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        exec(
            `python ../python-service/extract_ppt.py`,
            (error, stdout, stderr) => {
                if (error) {
                    console.error(error);
                    return res.status(500).json({
                        message: "Python Processing Failed"
                    });
                }

                res.json({
                    message: "File Uploaded + PPT Processed Successfully",
                    file: req.file.filename,
                    output: stdout
                });
            }
        );

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Upload Failed"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});