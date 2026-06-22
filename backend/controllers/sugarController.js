const pool = require("../config/db");

/*
=========================================
Add Sugar Record
POST /api/sugar
=========================================
*/
const addSugarRecord = async (req, res) => {

    try {

        const patient_id = req.user.patient_id;

        const {
            sugar_level,
            measurement_type,
            notes
        } = req.body;

        const result = await pool.query(
            `
            INSERT INTO blood_sugar_records
            (
                patient_id,
                sugar_level,
                measurement_type,
                notes
            )
            VALUES
            ($1,$2,$3,$4)
            RETURNING *
            `,
            [
                patient_id,
                sugar_level,
                measurement_type,
                notes
            ]
        );

        res.status(201).json({
            message: "Sugar record added",
            record: result.rows[0]
        });

    } catch (error) {

        console.error(
            "Add Sugar Error:",
            error
        );

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

/*
=========================================
Get Sugar Records
GET /api/sugar
=========================================
*/
const getSugarRecords = async (req, res) => {

    try {

        const patient_id =
            req.user.patient_id;

        const result =
            await pool.query(
                `
                SELECT
                    record_id,
                    sugar_level,
                    measurement_type,
                    notes,
                    recorded_at
                FROM blood_sugar_records
                WHERE patient_id = $1
                ORDER BY recorded_at DESC
                `,
                [patient_id]
            );

        res.status(200).json(
            result.rows
        );

    } catch (error) {

        console.error(
            "Get Sugar Error:",
            error
        );

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

/*
=========================================
Delete Sugar Record
DELETE /api/sugar/:id
=========================================
*/
const deleteSugarRecord = async (req, res) => {

    try {

        const patient_id =
            req.user.patient_id;

        const { id } =
            req.params;

        const result =
            await pool.query(
                `
                DELETE FROM blood_sugar_records
                WHERE record_id = $1
                AND patient_id = $2
                RETURNING *
                `,
                [
                    id,
                    patient_id
                ]
            );

        if (
            result.rows.length === 0
        ) {

            return res.status(404).json({
                message:
                "Record not found"
            });

        }

        res.status(200).json({
            message:
            "Record deleted"
        });

    } catch (error) {

        console.error(
            "Delete Sugar Error:",
            error
        );

        res.status(500).json({
            message:
            "Internal Server Error"
        });

    }

};

/*
=========================================
Sugar Analytics
GET /api/sugar/analytics
=========================================
*/
const getSugarAnalytics = async (req, res) => {

    try {

        const patient_id =
            req.user.patient_id;

        const result =
            await pool.query(
                `
                SELECT
                    ROUND(
                        AVG(sugar_level)::numeric,
                        2
                    ) AS average,

                    MAX(sugar_level)
                    AS highest,

                    MIN(sugar_level)
                    AS lowest,

                    COUNT(*)
                    AS total_records

                FROM blood_sugar_records

                WHERE patient_id = $1
                `,
                [patient_id]
            );

        res.status(200).json(
            result.rows[0]
        );

    } catch (error) {

        console.error(
            "Analytics Error:",
            error
        );

        res.status(500).json({
            message:
            "Internal Server Error"
        });

    }

};
const getSugarChartData = async (req, res) => {

    try {

        const patient_id =
            req.user.patient_id;

        const result =
            await pool.query(
                `
                SELECT
                    sugar_level,
                    recorded_at
                FROM blood_sugar_records
                WHERE patient_id = $1
                ORDER BY recorded_at
                `,
                [patient_id]
            );

        res.status(200).json(
            result.rows
        );

    } catch (error) {

        console.error(
            "Chart Data Error:",
            error
        );

        res.status(500).json({
            message:
            "Internal Server Error"
        });

    }

};

/*
=========================================
Exports
=========================================
*/
module.exports = {
    addSugarRecord,
    getSugarRecords,
    deleteSugarRecord,
    getSugarAnalytics,
    getSugarChartData
};