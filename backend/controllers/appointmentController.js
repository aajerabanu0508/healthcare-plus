const pool = require("../config/db");

const createAppointment = async (req, res) => {

    try {

        const patient_id = req.user.patient_id;

        const {
            doctor_id,
            appointment_date,
            appointment_time
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO appointments
            (
                patient_id,
                doctor_id,
                appointment_date,
                appointment_time,
                status
            )
            VALUES
            ($1,$2,$3,$4,$5)
            RETURNING *
            `,
            [
                patient_id,
                doctor_id,
                appointment_date,
                appointment_time,
                "Booked"
            ]
        );

        res.status(201).json({
    message:
    "Appointment Booked Successfully",

    appointment:
    result.rows[0]
});

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};
const getAppointments = async (req, res) => {

    try {

        const patient_id = req.user.patient_id;

        const result = await pool.query(
            `
           SELECT
               a.appointment_id,
               a.appointment_date,
               a.appointment_time,
               a.status,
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

        res.status(200).json(
            result.rows
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};
const cancelAppointment = async (req, res) => {

    try {

        const appointment_id = req.params.id;

        const patient_id = req.user.patient_id;

        const result = await pool.query(
            `
            DELETE FROM appointments
            WHERE appointment_id = $1
            AND patient_id = $2
            RETURNING *
            `,
            [
                appointment_id,
                patient_id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        res.status(200).json({
            message: "Appointment cancelled"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

module.exports = {
    createAppointment,
    getAppointments,
    cancelAppointment
};