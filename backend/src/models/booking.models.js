import mongoose from "mongoose";

const participantsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true
    },
    phoneNumber: {
        type: String,
        trim: true
    },
    emergencyContact: {
        type: String,
        trim: true
    },
    address: {
        type: String,
        trim: true
    },
    gender: {
        type: String,
        trim: true
    }
});

const bookingSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    trekName: {
        type: String,
        required: true,
        trim: true
    },
    trekDate: {
        type: String,
        required: true,
        trim: true
    },
    participants: [participantsSchema],
    totalMembers: {
        type: Number,
        required: true,
        default: 0
    },
    baseCost: {
        type: Number,
        required: true
    },
    additionalItems: [{
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }
    }],
    totalCost: {
        type: Number,
        required: true
    },
    isPaymentCompleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

export const Booking = mongoose.model('Booking', bookingSchema);
