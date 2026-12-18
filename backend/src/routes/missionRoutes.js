
const express = require("express");
const { body, validationResult } = require("express-validator");

const router = express.Router();

const {
    createMission,
    getAllMissions,
    getMissionById,
    assignVolunteer,
    updateMissionStatus
} = require("../controllers/missionController");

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

// CREATE MISSION
router.post(
    "/",
    [
        body("requestId").trim().notEmpty()
    ],
    validate,
    createMission
);

// GET ALL MISSIONS
router.get("/", getAllMissions);

// GET ONE MISSION
router.get("/:id", getMissionById);

// ASSIGN VOLUNTEER
router.post(
    "/:id/volunteers",
    [
        body("volunteerName").trim().notEmpty()
    ],
    validate,
    assignVolunteer
);

// UPDATE MISSION STATUS
router.patch(
    "/:id/status",
    [
        body("status").isIn([
            "planning",
            "active",
            "completed",
            "cancelled"
        ])
    ],
    validate,
    updateMissionStatus
);

module.exports = router;
