import mongoose from 'mongoose';

const requestCallback = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    whatsapp: {
        type: String,
        required: true,
        trim: true
    },
    city: {
        type: String,
        required: true,
        trim: true
    },
    experience: {
        type: String,
        enum: ["", "First Trek", "1-2 Treks", "3+ Treks"],
        default: ""
    },
    concerns: {
        type: [String],
        enum: ["Fitness", "Gear", "Altitude"],
        default: []
    },
    month: {
        type: Date,
        required: true
    },
    region: {
        type: String,
        enum: [
            "Himachal Pradesh",
            "Uttarakhand",
            "Jammu & Kashmir",
            "Ladakh",
            "Eastern India",
            "Southern India",
            "Central India",
            "International treks"
        ],
        required: true
    },
    specialProgram: {
        type: String,
        enum: [
            "",
            "Corporate Trek",
            "School Trek",
            "Custom Expedition",
            "Family Trek with Children",
            "Seniors Trek"
        ],
        default: ""
    },
    treks: {
        type: String,
        required: true,
        trim: true
    },
    call: {
        type: String,
        enum: ["Yes", "No"],
        required: true
    },
    slots: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true });

const requestCallbackModel = mongoose.model("requestCallback", requestCallback);
export default requestCallbackModel;
