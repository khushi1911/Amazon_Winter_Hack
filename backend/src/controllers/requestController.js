
const { randomUUID } = require("crypto");
const requests = require("../data/requestStore");

// CREATE REQUEST
exports.createRequest = (req, res) => {
    const {
        title,
        description,
        category,
        urgency,
        quantity,
        location
    } = req.body;

    const request = {
        id: randomUUID(),
        title,
        description,
        category,
        urgency,
        quantity: quantity || 1,
        location: location || {},
        status: "open",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    requests.set(request.id, request);

    return res.status(201).json({
        success: true,
        message: "Request created successfully",
        data: request
    });
};

// GET ALL REQUESTS
exports.getAllRequests = (req, res) => {
    let results = Array.from(requests.values());

    const { category, urgency, status } = req.query;

    if (category) {
        results = results.filter(r => r.category === category);
    }

    if (urgency) {
        results = results.filter(r => r.urgency === urgency);
    }

    if (status) {
        results = results.filter(r => r.status === status);
    }

    return res.status(200).json({
        success: true,
        count: results.length,
        data: results
    });
};

// GET REQUEST BY ID
exports.getRequestById = (req, res) => {
    const request = requests.get(req.params.id);

    if (!request) {
        return res.status(404).json({
            success: false,
            message: "Request not found"
        });
    }

    return res.status(200).json({
        success: true,
        data: request
    });
};

// UPDATE REQUEST STATUS
exports.updateRequestStatus = (req, res) => {
    const request = requests.get(req.params.id);

    if (!request) {
        return res.status(404).json({
            success: false,
            message: "Request not found"
        });
    }

    const allowedStatuses = [
        "open",
        "matched",
        "in_progress",
        "fulfilled",
        "cancelled"
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid request status"
        });
    }

    request.status = status;
    request.updatedAt = new Date().toISOString();

    requests.set(request.id, request);

    return res.status(200).json({
        success: true,
        message: "Request status updated",
        data: request
    });
};
