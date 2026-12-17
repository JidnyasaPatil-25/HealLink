
const express = require("express");
const mongoose = require("mongoose");

const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// POST - Book an appointment (login required)
router.post("/", protect, async (req, res) => {
    try {
        const { doctorId, date, time, reason } = req.body;

        if (!doctorId || !date || !time) {
            return res.status(400).json({
                success: false,
                message: "Doctor, date and time are required."
            });
        }

        if (!mongoose.Types.ObjectId.isValid(doctorId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid doctor ID."
            });
        }

        // Validate date format
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid appointment date."
            });
        }

        const appointmentDate = new Date(`${date}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (
            Number.isNaN(appointmentDate.getTime()) ||
            appointmentDate.toISOString().slice(0, 10) !== date ||
            appointmentDate < today
        ) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid future date or today."
            });
        }

        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found."
            });
        }

        if (!doctor.available) {
            return res.status(400).json({
                success: false,
                message: "This doctor is currently unavailable."
            });
        }

        const appointment = await Appointment.create({
            doctor: doctorId,
            patient: req.user.id,
            date,
            time,
            reason
        });

        const populatedAppointment = await Appointment.findById(
            appointment._id
        ).populate("doctor", "name specialization consultationFee");

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully!",
            data: populatedAppointment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to book appointment.",
            error: error.message
        });
    }
});

// GET - View appointments of the logged-in patient
router.get("/my", protect, async (req, res) => {
    try {
        const appointments = await Appointment.find({
            patient: req.user.id
        })
            .populate("doctor", "name specialization qualification location consultationFee")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch your appointments.",
            error: error.message
        });
    }
});

module.exports = router;
