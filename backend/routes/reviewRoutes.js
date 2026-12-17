
const express = require("express");
const mongoose = require("mongoose");
const Review = require("../models/Review");
const Doctor = require("../models/Doctor");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET: Fetch all public reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("patient", "name")
      .populate("doctor", "name specialization")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch reviews.",
    });
  }
});

// POST: Submit a review (login required)
router.post("/", protect, async (req, res) => {
  try {
    const { doctorId, rating, comment } = req.body;
    const patientId = req.user.id;

    if (!mongoose.isValidObjectId(doctorId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID.",
      });
    }

    const numericRating = Number(rating);

    if (
      !Number.isInteger(numericRating) ||
      numericRating < 1 ||
      numericRating > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5.",
      });
    }

    if (
      typeof comment !== "string" ||
      comment.trim().length < 5 ||
      comment.trim().length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "Review must contain 5 to 1000 characters.",
      });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found.",
      });
    }

    const review = await Review.create({
      doctor: doctorId,
      patient: patientId,
      rating: numericRating,
      comment: comment.trim(),
    });

    const populatedReview = await Review.findById(review._id)
      .populate("patient", "name")
      .populate("doctor", "name specialization");

    res.status(201).json({
      success: true,
      message: "Review submitted successfully!",
      data: populatedReview,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this doctor.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Unable to submit review.",
    });
  }
});

module.exports = router;
