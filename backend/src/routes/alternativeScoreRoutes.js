const express = require("express");

const router = express.Router();

const authenticate =
    require("../middleware/authMiddleware");

const {
    getAllScores,
    createScore,
    updateScore,
    deleteScore,
} = require("../controllers/alternativeScoreController");

router.get(
    "/",
    authenticate,
    getAllScores
);

router.post(
    "/",
    authenticate,
    createScore
);

router.put(
    "/:id",
    authenticate,
    updateScore
);

router.delete(
    "/:id",
    authenticate,
    deleteScore
);

module.exports = router;