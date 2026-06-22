const pool = require("../config/db");

const getDashboard = async (req, res) => {

    try {

        const patient_id = req.user.patient_id;

        // Patient Info
        const patientResult = await pool.query(
            `
            SELECT
                patient_id,
                full_name,
                email,
                age,
                gender
            FROM patients
            WHERE patient_id = $1
            `,
            [patient_id]
        );

        // Latest Sugar Reading
        const sugarResult = await pool.query(
            `
            SELECT
                sugar_level,
                measurement_type,
                recorded_at
            FROM blood_sugar_records
            WHERE patient_id = $1
            ORDER BY recorded_at DESC
            LIMIT 1
            `,
            [patient_id]
        );

        // Appointments
        const appointmentResult = await pool.query(
            `
            SELECT
                a.appointment_id,
                a.appointment_date,
                a.appointment_time,
                d.doctor_name,
                d.specialization
            FROM appointments a
            JOIN doctors d
            ON a.doctor_id = d.doctor_id
            WHERE a.patient_id = $1
            ORDER BY a.appointment_date
            `,
            [patient_id]
        );

        res.status(200).json({
            patient: patientResult.rows[0],
            latest_sugar: sugarResult.rows[0] || null,
            appointments: appointmentResult.rows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

module.exports = {
    getDashboard
};