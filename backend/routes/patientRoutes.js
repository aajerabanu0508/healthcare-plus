const express = require("express");
const router = express.Router();

const {
    registerPatient,
    loginPatient
} = require("../controllers/patientController");

const authMiddleware =
    require("../middleware/authMiddleware");

router.post(
    "/register",
    registerPatient
);

router.post(
    "/login",
    loginPatient
);

router.get(
    "/dashboard",
    authMiddleware,
    (req, res) => {

        res.json({
            message: "Welcome to Dashboard",
            user: req.user
        });

    }
);

module.exports = router;