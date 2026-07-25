const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");

const {
    getAllCriteria,
    createCriteria,
    updateCriteria,
    deleteCriteria
} = require("../controllers/criteriaController");

router.get(
    "/",
    authenticate,
    getAllCriteria
);

router.post(
    "/",
    authenticate,
    createCriteria
);

router.put(
    "/:id",
    authenticate,
    updateCriteria
);

router.delete(
    "/:id",
    authenticate,
    deleteCriteria
);

module.exports = router;