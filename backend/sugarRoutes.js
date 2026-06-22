const express = require("express");

const router = express.Router();

const authMiddleware =
    require("../middleware/authMiddleware");

const {
    addSugarRecord,
    getSugarRecords,
    deleteSugarRecord
} = require("../controllers/sugarController");

router.post(
    "/",
    authMiddleware,
    addSugarRecord
);

router.get(
    "/",
    authMiddleware,
    getSugarRecords
);

router.delete(
    "/:id",
    authMiddleware,
    deleteSugarRecord
);

module.exports = router;