require("dotenv").config();

const pool = require("./config/db");

async function testDB() {
    try {
        const result = await pool.query(
            "SELECT NOW()"
        );

        console.log("Connected!");
        console.log(result.rows);

    } catch (err) {

        console.error("DB Error:");
        console.error(err);

    } finally {

        await pool.end();

    }
}

testDB();