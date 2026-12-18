
const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const {
    createRequest,
    getAllRequests,
    getRequestById,
    updateRequestStatus
} = require("../controllers/requestController");

// Validation middleware
const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    next();
};

// CREATE
router.post(
    "/",
    [
        body("title").trim().notEmpty().withMessage("Title is required"),
        body("description").trim().notEmpty().withMessage("Description is required"),
        body("category")
            .isIn(["food", "clothing", "books", "toys", "essentials", "other"])
            .withMessage("Invalid category"),
        body("urgency")
            .isIn(["low", "medium", "high", "urgent"])
            .withMessage("Invalid urgency"),
        body("quantity")
            .optional()
            .isInt({ min: 1 })
            .withMessage("Quantity must be a positive integer")
    ],
    validateRequest,
    createRequest
);

// READ ALL
router.get("/", getAllRequests);

// READ ONE
router.get("/:id", getRequestById);

// UPDATE STATUS
router.patch(
    "/:id/status",
    [
        body("status")
            .isIn(["open", "matched", "in_progress", "fulfilled", "cancelled"])
            .withMessage("Invalid status")
    ],
    validateRequest,
    updateRequestStatus
);

module.exports = router;
