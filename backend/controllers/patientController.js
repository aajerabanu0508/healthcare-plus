
const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register Patient
const registerPatient = async (req, res) => {
    try {

        const {
            full_name,
            email,
            password,
            age,
            gender,
            phone
        } = req.body;

        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingPatient = await pool.query(
            "SELECT * FROM patients WHERE email = $1",
            [email]
        );

        if (existingPatient.rows.length > 0) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `
            INSERT INTO patients
            (
                full_name,
                email,
                password_hash,
                age,
                gender,
                phone
            )
            VALUES
            ($1, $2, $3, $4, $5, $6)
            RETURNING
            patient_id,
            full_name,
            email
            `,
            [
                full_name,
                email,
                passwordHash,
                age,
                gender,
                phone
            ]
        );

        return res.status(201).json({
            message: "Patient registered successfully",
            patient: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

// Login Patient
const loginPatient = async (req, res) => {
    try {

        const { email, password } = req.body;

        const result = await pool.query(
            "SELECT * FROM patients WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email"
            });
        }

        const patient = result.rows[0];

        const validPassword = await bcrypt.compare(
            password,
            patient.password_hash
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }
        console.log("Patient:", patient);
        const token = jwt.sign(
            {
                patient_id: patient.patient_id,
                email: patient.email,
                role: patient.role

            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

module.exports = {
    registerPatient,
    loginPatient
};

