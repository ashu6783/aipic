// src/utils/sendPasswordResetEmail.js
import nodemailer from "nodemailer";

// Send password reset email
const sendPasswordResetEmail = async (email, resetToken) => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "Gmail", // Or configure SMTP
      auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS, // App Password or SMTP password
      },
    });

    // Password reset URL (Frontend link)
    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset Request",
      html: `
        <div style="font-family: Arial, sans-serif; text-align: center;">
          <h2 style="color: #333;">Reset Your Password</h2>
          <p style="color: #555;">Click the link below to change your password:</p>
          <a href="${resetUrl}" 
             style="display: inline-block; background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin-top: 10px;">
            Reset Password
          </a>
          <p style="color: #777; margin-top: 20px;">
            If you did not request this, please ignore this email.
          </p>
        </div>
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log("Password reset email sent:", info.response);
    return true;
  } catch (error) {
    console.error("Error sending password reset email:", error);
    return false;
  }
};

export default sendPasswordResetEmail;
