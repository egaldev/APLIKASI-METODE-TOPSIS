const express = require("express");

const router = express.Router();

const authenticate =
    require("../middleware/authMiddleware");

const {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser,
} = require("../controllers/userController");

router.get(
    "/",
    authenticate,
    getAllUsers
);

router.post(
    "/",
    authenticate,
    createUser
);

router.put(
    "/:id",
    authenticate,
    updateUser
);

router.delete(
    "/:id",
    authenticate,
    deleteUser
);

module.exports = router;