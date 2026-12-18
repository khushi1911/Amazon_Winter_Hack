
const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const {
    registerUser,
    loginUser,
    getMyProfile
} = require("../controllers/userController");

const { authenticate } = require("../middleware/authMiddleware");

const validate = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    next();
};

// REGISTER
router.post(
    "/register",
    [
        body("name").trim().notEmpty(),
        body("email").isEmail(),
        body("password").isLength({ min: 8 }),
        body("role").isIn([
            "donor",
            "volunteer",
            "requester",
            "business"
        ]),
        body("phone").optional().isString()
    ],
    validate,
    registerUser
);

// LOGIN
router.post(
    "/login",
    [
        body("email").isEmail(),
        body("password").notEmpty()
    ],
    validate,
    loginUser
);

// MY PROFILE
router.get("/me", authenticate, getMyProfile);

module.exports = router;
