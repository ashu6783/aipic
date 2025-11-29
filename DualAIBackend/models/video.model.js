import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    prompt: {
      type: String,
      required: [true, "Prompt is required."],
      trim: true,
      minlength: [5, "Prompt must be at least 5 characters."],
      maxlength: [500, "Prompt cannot exceed 500 characters."],
    },
    videoUrl: {
      type: String,
      required: [true, "Video URL is required."],
      validate: {
        validator: function (value) {
          return /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(value);
        },
        message: "Invalid video URL format.",
      },
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required."],
    },
    cloudinaryId: {
        type: String,
        required: true,
      },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Video = mongoose.model("Video", videoSchema);

export default Video;
