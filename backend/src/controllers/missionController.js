
const { randomUUID } = require("crypto");
const missions = require("../data/missionStore");
const requests = require("../data/requestStore");
const donations = require("../data/donationStore");

// CREATE MISSION FROM REQUEST
exports.createMission = (req, res) => {
    const { requestId, title, description } = req.body;

    const request = requests.get(requestId);

    if (!request) {
        return res.status(404).json({
            success: false,
            message: "Linked request not found"
        });
    }

    const existingMission = Array.from(missions.values())
        .find(m => m.requestId === requestId);

    if (existingMission) {
        return res.status(409).json({
            success: false,
            message: "A mission already exists for this request"
        });
    }

    const mission = {
        id: randomUUID(),
        requestId,
        title: title || request.title,
        description: description || request.description,
        volunteers: [],
        status: "planning",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    missions.set(mission.id, mission);

    return res.status(201).json({
        success: true,
        message: "Kindness mission created",
        data: mission
    });
};

// GET ALL MISSIONS
exports.getAllMissions = (req, res) => {
    let results = Array.from(missions.values());

    if (req.query.status) {
        results = results.filter(
            m => m.status === req.query.status
        );
    }

    return res.status(200).json({
        success: true,
        count: results.length,
        data: results
    });
};

// GET MISSION DETAILS
exports.getMissionById = (req, res) => {
    const mission = missions.get(req.params.id);

    if (!mission) {
        return res.status(404).json({
            success: false,
            message: "Mission not found"
        });
    }

    const contributions = Array.from(donations.values())
        .filter(d => d.requestId === mission.requestId);

    return res.status(200).json({
        success: true,
        data: {
            ...mission,
            contributions,
            contributionCount: contributions.length
        }
    });
};

// ASSIGN VOLUNTEER
exports.assignVolunteer = (req, res) => {
    const mission = missions.get(req.params.id);
    const { volunteerName } = req.body;

    if (!mission) {
        return res.status(404).json({
            success: false,
            message: "Mission not found"
        });
    }

    if (mission.status === "completed" || mission.status === "cancelled") {
        return res.status(400).json({
            success: false,
            message: "Cannot assign volunteers to a closed mission"
        });
    }

    const volunteer = {
        id: randomUUID(),
        name: volunteerName,
        assignedAt: new Date().toISOString()
    };

    mission.volunteers.push(volunteer);
    mission.updatedAt = new Date().toISOString();

    missions.set(mission.id, mission);

    return res.status(200).json({
        success: true,
        message: "Volunteer assigned successfully",
        data: mission
    });
};

// UPDATE MISSION STATUS
exports.updateMissionStatus = (req, res) => {
    const mission = missions.get(req.params.id);

    if (!mission) {
        return res.status(404).json({
            success: false,
            message: "Mission not found"
        });
    }

    const allowedStatuses = [
        "planning",
        "active",
        "completed",
        "cancelled"
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid mission status"
        });
    }

    mission.status = status;
    mission.updatedAt = new Date().toISOString();

    missions.set(mission.id, mission);

    return res.status(200).json({
        success: true,
        message: "Mission status updated",
        data: mission
    });
};
