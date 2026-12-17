const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    issue: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

const Report = mongoose.model("Report", reportSchema);

module.exports = Report;