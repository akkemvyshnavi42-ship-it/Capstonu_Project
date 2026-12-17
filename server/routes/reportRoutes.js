const express = require("express");
const router = express.Router();

const Report = require("../models/Report");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Test Report API
router.get("/test", (req, res) => {
    res.send("Report API is working!");
});

// Submit a new report (Login required)
router.post("/", authMiddleware, async(req, res) => {
    try {
        const { name, issue, description } = req.body;

        if (!name || !issue || !description) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const newReport = new Report({
            userId: req.user._id,
            name: name.trim(),
            issue,
            description: description.trim()
        });

        await newReport.save();

        res.status(201).json({
            message: "Report submitted successfully!",
            report: newReport
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit report",
            error: error.message
        });
    }
});

// View all reports (Admin only)
router.get("/", authMiddleware, adminMiddleware, async(req, res) => {
    try {
        const reports = await Report.find()
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(reports);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch reports",
            error: error.message
        });
    }
});

module.exports = router;