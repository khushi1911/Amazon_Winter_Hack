
const { randomUUID } = require("crypto");
const donations = require("../data/donationStore");
const requests = require("../data/requestStore");

// CREATE DONATION
exports.createDonation = (req, res) => {
    const {
        requestId,
        donorName,
        item,
        category,
        quantity,
        location
    } = req.body;

    const request = requests.get(requestId);

    if (!request) {
        return res.status(404).json({
            success: false,
            message: "Linked request not found"
        });
    }

    const donation = {
        id: randomUUID(),
        requestId,
        donorName,
        item,
        category,
        quantity,
        location: location || {},
        status: "pledged",
        createdAt: new Date().toISOString()
    };

    donations.set(donation.id, donation);

    return res.status(201).json({
        success: true,
        message: "Donation registered successfully",
        data: donation
    });
};

// GET ALL DONATIONS
exports.getAllDonations = (req, res) => {
    let results = Array.from(donations.values());

    if (req.query.requestId) {
        results = results.filter(
            d => d.requestId === req.query.requestId
        );
    }

    if (req.query.status) {
        results = results.filter(
            d => d.status === req.query.status
        );
    }

    return res.status(200).json({
        success: true,
        count: results.length,
        data: results
    });
};

// GET DONATION BY ID
exports.getDonationById = (req, res) => {
    const donation = donations.get(req.params.id);

    if (!donation) {
        return res.status(404).json({
            success: false,
            message: "Donation not found"
        });
    }

    return res.status(200).json({
        success: true,
        data: donation
    });
};

// UPDATE DONATION STATUS
exports.updateDonationStatus = (req, res) => {
    const donation = donations.get(req.params.id);

    if (!donation) {
        return res.status(404).json({
            success: false,
            message: "Donation not found"
        });
    }

    const allowedStatuses = [
        "pledged",
        "collected",
        "delivered",
        "cancelled"
    ];

    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid donation status"
        });
    }

    donation.status = status;
    donation.updatedAt = new Date().toISOString();

    donations.set(donation.id, donation);

    return res.status(200).json({
        success: true,
        message: "Donation status updated",
        data: donation
    });
};
