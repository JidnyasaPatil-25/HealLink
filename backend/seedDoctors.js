
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Doctor = require("./models/Doctor");

dotenv.config();

const seedDoctors = async () => {
    try {
        await connectDB();

        const doctors = [
            {
                name: "Dr. Priya Deshmukh",
                specialization: "Dermatologist",
                qualification: "MBBS, MD Dermatology",
                experience: 8,
                consultationFee: 600,
                location: "Mumbai",
                rating: 4.7,
                available: true
            },
            {
                name: "Dr. Amit Patil",
                specialization: "Dentist",
                qualification: "BDS, MDS",
                experience: 6,
                consultationFee: 400,
                location: "Pune",
                rating: 4.3,
                available: true
            },
            {
                name: "Dr. Sneha Joshi",
                specialization: "Neurologist",
                qualification: "MBBS, DM Neurology",
                experience: 12,
                consultationFee: 800,
                location: "Nashik",
                rating: 4.8,
                available: true
            }
        ];

        await Doctor.insertMany(doctors);

        console.log("Three sample doctors added successfully!");

    } catch (error) {
        console.error("Error adding doctors:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

seedDoctors();