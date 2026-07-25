const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {
    getAllAlternatives,
    createAlternative,
    updateAlternative,
    deleteAlternative,
} = require("../controllers/alternativeController");

router.get(
    "/",
    authenticate,
    getAllAlternatives
);

router.post(
    "/",
    authenticate,
    createAlternative
);

router.put(
    "/:id",
    authenticate,
    updateAlternative
);

router.delete(
    "/:id",
    authenticate,
    deleteAlternative
);

module.exports = router;