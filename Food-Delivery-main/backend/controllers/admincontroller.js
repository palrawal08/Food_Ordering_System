// backend/controllers/admincontroller.js

import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import userModel from "../models/userModel.js"; // Correct path

// Load environment variables from .env file
dotenv.config();

const seedAdmin = async () => {
    // Read credentials from the .env file
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const mongoUrl = process.env.MONGO_URL;

    // A check to make sure the .env file is being read correctly
    if (!adminEmail || !adminPassword || !mongoUrl) {
        console.error("❌ Error: Make sure ADMIN_EMAIL, ADMIN_PASSWORD, and MONGO_URL are set in your .env file.");
        process.exit(1);
    }
    
    try {
        await mongoose.connect(mongoUrl);
        console.log("DB Connected for admin seeding.");

        const existingAdmin = await userModel.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log(`Admin user with email ${adminEmail} already exists.`);
        } else {
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            await userModel.create({
                name: "Admin",
                email: adminEmail,
                password: hashedPassword,
                role: "admin",
            });
            console.log(`Admin user created: ${adminEmail} / ${adminPassword}`);
        }
    } catch (err) {
        console.error("❌ DB connection or seeding failed", err);
    } finally {
        // Disconnect from the database when done
        await mongoose.disconnect();
        console.log("DB Disconnected.");
    }
};

// Run the seeder function
seedAdmin();