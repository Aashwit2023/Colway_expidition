import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/user.models.js";
import requestCallbackModels from "../models/requestCallback.models.js";
import ContactMessage from "../models/contactMessage.models.js";
import { Booking } from "../models/booking.models.js";
import {
  sendSignupEmail,
  sendConfirmBookingEmail,
  sendContactNotificationEmail,
  sendCallbackNotificationEmail,
} from "../services/emailServices.js";

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

//.............Landing Page.............
export const home = async (req, res) => {
  try {
    return res.status(200).send("Welcome to Colway Expedition API");
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//.............SignUp.............
export const signUp = async (req, res) => {
  try {
    const { firstname, lastname, email, password, cnfmPassword } = req.body || {};

    if (!firstname?.trim() || !lastname?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "All required fields must be filled!" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long." });
    }

    if (password !== cnfmPassword) {
      return res.status(400).json({ message: "Passwords do not match!" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existEmail = await User.findOne({
      email: { $regex: `^${escapeRegex(normalizedEmail)}$`, $options: "i" },
    });

    if (existEmail) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    // Send welcome email asynchronously so slow SMTP never blocks registration
    sendSignupEmail(user.email, user.firstname);

    return res.status(201).json({
      message: "Account created successfully!",
      user: {
        id: user._id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists!" });
    }
    console.error("SignUp error:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//.............Login.............
export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email?.trim() || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const userExist = await User.findOne({
      email: { $regex: `^${escapeRegex(normalizedEmail)}$`, $options: "i" },
    });

    if (!userExist) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordMatch = await bcrypt.compare(password, userExist.password);
    if (!isPasswordMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    return res.status(200).json({
      message: "Login successful!",
      user: {
        id: userExist._id,
        firstname: userExist.firstname,
        lastname: userExist.lastname,
        email: userExist.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//.............Request-Callback.............
export const requestCallback = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      whatsapp,
      city,
      experience,
      concerns,
      month,
      region,
      specialProgram,
      treks,
      call,
      slots,
    } = req.body || {};

    if (!firstName?.trim() || !email?.trim() || !phone?.trim() || !whatsapp?.trim() || !city?.trim() || !month || !region || !treks || !call || !slots) {
      return res.status(400).json({ message: "Please fill all required fields." });
    }

    const parsedMonth = new Date(month.length === 7 ? `${month}-01T00:00:00.000Z` : month);
    if (Number.isNaN(parsedMonth.getTime())) {
      return res.status(400).json({ message: "Invalid planned month provided." });
    }

    const request = await requestCallbackModels.create({
      firstName: firstName.trim(),
      lastName: lastName?.trim() || "",
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      whatsapp: whatsapp.trim(),
      city: city.trim(),
      experience: experience || "",
      concerns: Array.isArray(concerns) ? concerns : [],
      month: parsedMonth,
      region,
      specialProgram: specialProgram || "",
      treks,
      call,
      slots,
    });

    sendCallbackNotificationEmail(request);

    return res.status(201).json({
      message: "Request submitted successfully!",
      request: {
        id: request._id,
        firstName: request.firstName,
        lastName: request.lastName,
        email: request.email,
        phone: request.phone,
        whatsapp: request.whatsapp,
        city: request.city,
        experience: request.experience,
        concerns: request.concerns,
        month: request.month,
        region: request.region,
        specialProgram: request.specialProgram,
        treks: request.treks,
        call: request.call,
        slots: request.slots,
      },
    });
  } catch (error) {
    console.error("RequestCallback error:", error.message);
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//.............Contact Message.............
export const submitContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const saved = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
    });

    sendContactNotificationEmail(saved);

    return res.status(201).json({
      message: "Message sent! We will get back to you soon.",
      id: saved._id,
    });
  } catch (error) {
    console.error("Contact submission error:", error.message);
    return res.status(500).json({ message: "Failed to submit message." });
  }
};

//----------------Create-Bookings--------------------------
export const createBooking = async (req, res) => {
  try {
    const {
      userEmail,
      trekName,
      trekDate,
      participants,
      baseCost,
      additionalItems,
      totalCost,
      isPaymentCompleted,
    } = req.body || {};

    if (!userEmail || !trekName || !trekDate || !Array.isArray(participants) || participants.length === 0) {
      return res.status(400).json({ message: "Required fields are missing or no participants provided" });
    }

    if (typeof baseCost !== "number" || typeof totalCost !== "number" || baseCost < 0 || totalCost < 0) {
      return res.status(400).json({ message: "Invalid booking cost values." });
    }

    const booking = await Booking.create({
      userEmail: userEmail.trim().toLowerCase(),
      trekName: trekName.trim(),
      trekDate: trekDate.trim(),
      participants,
      totalMembers: participants.length,
      baseCost,
      additionalItems: Array.isArray(additionalItems) ? additionalItems : [],
      totalCost,
      isPaymentCompleted: Boolean(isPaymentCompleted),
    });

    return res.status(201).json({
      message: "Booking submitted successfully!",
      booking,
    });
  } catch (error) {
    console.error("CreateBooking error:", error.message);
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

//-----------------Update-Booking----------------------
export const updatebooking = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid booking ID" });
    }

    const existingBooking = await Booking.findById(id);
    if (!existingBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const allowedFields = [
      "trekName",
      "trekDate",
      "participants",
      "baseCost",
      "additionalItems",
      "totalCost",
      "isPaymentCompleted",
    ];

    const sanitizedUpdate = {};
    for (const field of allowedFields) {
      if (req.body && req.body[field] !== undefined) {
        sanitizedUpdate[field] = req.body[field];
      }
    }

    if (Array.isArray(sanitizedUpdate.participants)) {
      sanitizedUpdate.totalMembers = sanitizedUpdate.participants.length;
    }

    const wasPaid = Boolean(existingBooking.isPaymentCompleted);
    const booking = await Booking.findByIdAndUpdate(
      id,
      { $set: sanitizedUpdate },
      { new: true, runValidators: true }
    );

    // Only send confirmation email when payment transitions from unpaid -> paid
    if (!wasPaid && booking.isPaymentCompleted) {
      sendConfirmBookingEmail(booking);
    }

    return res.status(200).json({ message: "Booking updated successfully!", booking });
  } catch (error) {
    console.error("UpdateBooking error:", error.message);
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
