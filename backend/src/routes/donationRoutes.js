
const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const {
    createDonation,
    getAllDonations,
    getDonationById,
    updateDonationStatus
} = require("../controllers/donationController");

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

// CREATE DONATION
router.post(
    "/",
    [
        body("requestId").trim().notEmpty(),
        body("donorName").trim().notEmpty(),
        body("item").trim().notEmpty(),
        body("category")
            .isIn(["food", "clothing", "shoes", "blankets", "toys", "books", "other"]),
        body("quantity").isInt({ min: 1 })
    ],
    validate,
    createDonation
);

// GET ALL DONATIONS
router.get("/", getAllDonations);

// GET DONATION BY ID
router.get("/:id", getDonationById);

// UPDATE STATUS
router.patch(
    "/:id/status",
    [
        body("status").isIn([
            "pledged",
            "collected",
            "delivered",
            "cancelled"
        ])
    ],
    validate,
    updateDonationStatus
);

module.exports = router;
