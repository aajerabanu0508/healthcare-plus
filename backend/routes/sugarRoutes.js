const express = require("express");

const router = express.Router();
const authMiddleware =
require("../middleware/authMiddleware");
const {
    addSugarRecord,
    getSugarRecords,
    deleteSugarRecord,
    getSugarAnalytics,
    getSugarChartData
} = require("../controllers/sugarController");

router.post(
    "/",
    authMiddleware,
    addSugarRecord
);

router.get(
    "/analytics",
    authMiddleware,
    getSugarAnalytics
);
router.get(
    "/chart-data",
    authMiddleware,
    getSugarChartData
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