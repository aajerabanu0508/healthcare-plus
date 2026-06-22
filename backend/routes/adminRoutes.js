const express =
require("express");

const router =
express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
    getAllAppointments,
    updateAppointmentStatus
} =
require(
    "../controllers/adminController"
);

router.get(
    "/appointments",

    authMiddleware,

    roleMiddleware(
        "admin",
        "receptionist"
    ),

    getAllAppointments
);

router.put(
    "/appointments/:id/status",

    authMiddleware,

    roleMiddleware(
        "admin"
    ),

    updateAppointmentStatus
);

module.exports =
router;