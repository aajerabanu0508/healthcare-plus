const pool = require("../config/db");

const getAllAppointments = async (req, res) => {

    try {

        const result =
            await pool.query(
                `
                SELECT
                    a.appointment_id,
                    p.full_name,
                    p.phone,

                    d.doctor_name,
                    d.specialization,

                    a.appointment_date,
                    a.appointment_time,
                    a.status

                FROM appointments a

                JOIN patients p
                ON a.patient_id = p.patient_id

                JOIN doctors d
                ON a.doctor_id = d.doctor_id

                ORDER BY
                a.appointment_date,
                a.appointment_time
                `
            );

        res.status(200).json(
            result.rows
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
            "Internal Server Error"
        });

    }

};
const updateAppointmentStatus = async (req, res) => {

    try {

        const { id } = req.params;

        const { status } = req.body;

        const result =
            await pool.query(
                `
                UPDATE appointments
                SET status = $1
                WHERE appointment_id = $2
                RETURNING *
                `,
                [
                    status,
                    id
                ]
            );

        if (
            result.rows.length === 0
        ) {

            return res.status(404).json({
                message:
                "Appointment Not Found"
            });

        }

        res.status(200).json({
            message:
            "Status Updated",
            appointment:
            result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
            "Internal Server Error"
        });

    }

};

module.exports = {
    getAllAppointments,
    updateAppointmentStatus
};