import mongoose from "mongoose";

// Define the image schema
const imageSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
      validate: {
        validator: function (v) {
          return /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i.test(v);
        },
        message: "Please provide a valid image URL",
      },
    },
    prompt: {
      type: String,
      minlength: [3, "Prompt must be at least 3 characters"],
      maxlength: [500, "Prompt cannot exceed 500 characters"],
      trim: true,
    },
    category: {
      type: String,
    
      enum: {
        values: ["nature", "tech", "art", "abstract", "other"],
        message: "Category must be one of: nature, tech, art, abstract, other",
      },
      default: "other",
    },
    resolution: {
      type: String,
      enum: {
        values: ["256x256", "512x512", "1024x1024"],
        message: "Resolution must be one of: 256x256, 512x512, 1024x1024",
      },
    },
    color: {
      type: String,
      default: "full-color",
      enum: {
        values: ["full-color", "black-and-white"],
        message: "Color must be either 'full-color' or 'black-and-white'",
      },
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },
  },
  {
    timestamps: true, // ✅ Add createdAt and updatedAt timestamps
  }
);

// Create and export the model
const Image = mongoose.model("Image", imageSchema);
export default Image;
