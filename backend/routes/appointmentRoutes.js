const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {
    createAppointment,
    getAppointments,
    cancelAppointment
} = require("../controllers/appointmentController");

router.post(
    "/",
    authMiddleware,
    createAppointment
);

router.get(
    "/",
    authMiddleware,
    getAppointments
);

router.delete(
    "/:id",
    authMiddleware,
    cancelAppointment
);

module.exports = router;