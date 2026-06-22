const pool = require("../config/db");

const getProfile = async (req, res) => {

    try {

        const patient_id = req.user.patient_id;

        const result = await pool.query(
            `
            SELECT
                patient_id,
                full_name,
                email,
                age,
                gender,
                phone
            FROM patients
            WHERE patient_id = $1
            `,
            [patient_id]
        );

        res.json(result.rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

const updateProfile = async (req, res) => {

    try {

        const patient_id = req.user.patient_id;

        const {
            age,
            gender,
            phone
        } = req.body;

        const result = await pool.query(
            `
            UPDATE patients
            SET
                age = $1,
                gender = $2,
                phone = $3
            WHERE patient_id = $4
            RETURNING *
            `,
            [
                age,
                gender,
                phone,
                patient_id
            ]
        );

        res.json({
            message: "Profile Updated",
            patient: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

module.exports = {
    getProfile,
    updateProfile
};