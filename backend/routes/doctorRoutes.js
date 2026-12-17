
const express = require("express");
const router = express.Router();

const Doctor = require("../models/Doctor");

// GET API - Fetch all doctors or search doctors
router.get("/", async (req, res) => {
    try {
        const {
            specialization,
            location,
            minFee,
            maxFee,
            minExperience,
            maxExperience
        } = req.query;

        const filter = {};

        // Filter by specialization
        if (specialization) {
            filter.specialization = {
                $regex: specialization,
                $options: "i"
            };
        }

        // Filter by location
        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        // Filter by consultation fee
        if (minFee || maxFee) {
            filter.consultationFee = {};

            if (minFee) {
                filter.consultationFee.$gte = Number(minFee);
            }

            if (maxFee) {
                filter.consultationFee.$lte = Number(maxFee);
            }
        }

        // Filter by experience
        if (minExperience || maxExperience) {
            filter.experience = {};

            if (minExperience) {
                filter.experience.$gte = Number(minExperience);
            }

            if (maxExperience) {
                filter.experience.$lte = Number(maxExperience);
            }
        }

        const doctors = await Doctor.find(filter);

        res.status(200).json({
            success: true,
            count: doctors.length,
            data: doctors
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch doctors",
            error: error.message
        });
    }
});


// GET API - Fetch a single doctor by ID
router.get("/:id", async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            success: true,
            data: doctor
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch doctor",
            error: error.message
        });
    }
});


module.exports = router;
