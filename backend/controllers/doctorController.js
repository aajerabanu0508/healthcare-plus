const pool = require("../config/db");

const getDoctors = async (req, res) => {

    try {

        const result = await pool.query(
            "SELECT * FROM doctors"
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

module.exports = {
    getDoctors
};