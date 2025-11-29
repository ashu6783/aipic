import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import generateToken from "../utils/generateToken.js";
import cloudinary from "../db/cloudinary.js";
import crypto from "crypto";
import sendPasswordResetEmail from "../utils/sendPasswordResetEmail.js";
// @desc Register new user
// @route POST /api/auth/signup
// @access Public
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      // Generate token and set in cookie
      generateToken(res, user._id);

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Authenticate user and login
// @route POST /api/auth/login
// @access Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check if user exists and get password
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate token and set in cookie
    generateToken(res, user._id);

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Logout user and clear token
// @route POST /api/auth/logout
// @access Private
const logoutUser = (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: "Logged out successfully" });
};

// @desc Get logged-in user profile
// @route GET /api/auth/profile
// @access Private
const getUserProfile = (req, res) => {
  const user = req.user;

  res.status(200).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    profileImage: user.profileImage,
    responses: user.responses,
    generatedImage: user.generatedImage

  });
};




// 🖼️ Update or Add Profile Picture Without Multer

const updateProfilePicture = async (req, res) => {
  try {
    // Check if file is uploaded
    if (!req.file) {
      return res.status(400).json({ message: "No profileImage provided!" });
    }

    // Convert buffer to base64
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    // Upload base64 image to Cloudinary
    const result = await cloudinary.uploader.upload(base64Image, {
      folder: "user_profiles",
    });

    // Find the user by ID
    const user = await User.findById(req.user._id);

    // Delete old image if exists
    if (user.profileImage) {
      const publicId = user.profileImage
        .split("/")
        .slice(-1)[0]
        .split(".")[0];
      await cloudinary.uploader.destroy(`user_profiles/${publicId}`);
    }

    // Update user's profile image with new URL
    user.profileImage = result.secure_url;
    await user.save();

    // Send success response
    res.status(200).json({
      success: true,
      message: "Profile picture updated successfully!",
      profileImage: user.profileImage,
    });
  } catch (error) {
    console.error("❌ Error uploading profile picture:", error);
    res.status(500).json({ message: "Server error. Could not upload image." });
  }
};



// Controller: Send password reset email
export const sendResetLinkController = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    // Generate secure reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000; // Token valid for 15 minutes
    await user.save();

    // Send reset link to user's email
    const emailSent = await sendPasswordResetEmail(email, resetToken);
    if (emailSent) {
      res.status(200).json({
        success: true,
        message: "Password reset link sent to your email.",
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Error sending reset email. Try again later.",
      });
    }
  } catch (error) {
    console.error("Error in sending reset email:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

// Controller: Reset password using token
export const resetPasswordController = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    // Find user by reset token and validate
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }, // Check token validity
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset token.",
      });
    }

    // Hash new password before saving
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user's password
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password updated successfully.",
    });
  } catch (error) {
    console.error("Error in resetting password:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};



export {
  registerUser, loginUser, logoutUser, getUserProfile, updateProfilePicture, 
};
