import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcryptjs";






/**
 * ONE-TIME ADMIN SETUP
 */


export const setupAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }

    const adminExists = await User.findOne({ role: "admin" });
    if (adminExists) {
      return res.status(403).json({ message: "Admin already exists" });
    }

    // 🚨 DO NOT HASH HERE
    const admin = await User.create({
      username: username.toLowerCase(),
      password, // ✅ plain password
      role: "admin",
      active: true
    });

    res.status(201).json({
      message: "Admin created successfully",
      admin: {
        id: admin._id,
        username: admin.username
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to setup admin" });
  }
};



export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }

    const user = await User.findOne({
      username: username.toLowerCase(),
      active: true
    }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Login failed" });
  }
};


export const adminExists = async (req, res) => {
  const exists = await User.exists({ role: "admin" });
  res.json({ exists: !!exists });
};


/**
 * CHANGE OWN PASSWORD (Admin or Editor)
 */
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await User.findById(req.user.id).select("+password");

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password incorrect" });
    }

    user.password = newPassword; // 🔐 auto-hashed by model
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to change password" });
  }
};
