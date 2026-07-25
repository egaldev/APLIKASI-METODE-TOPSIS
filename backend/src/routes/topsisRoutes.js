const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {
    calculateTopsis,
} = require("../controllers/topsisController");

router.get(
    "/calculate",
    authenticate,
    calculateTopsis
);

module.exports = router;