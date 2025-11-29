import User from "../models/user.model.js";
import Video from "../models/video.model.js";
import cloudinary from "../db/cloudinary.js";
import generateVideo from "../utils/generateVideo.js"; // 🎥 Import video generator

// 🎥 Generate video and upload to Cloudinary
export const storeVideo = async (req, res) => {
  const { prompt} = req.body;
    const userId = req.user._id;

  if (!prompt || !userId) {
    return res.status(400).json({ error: "Prompt and user ID are required." });
  }

  try {
    // ✅ Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }

    // 🎥 Generate video using Hugging Face API
    const videoBuffer = await generateVideo(prompt);

    // ✅ Upload video buffer to Cloudinary
    const uploadResponse = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: "video", folder: "ai_videos" },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );
      uploadStream.end(videoBuffer);
    });

    // ✅ Create and save video in MongoDB
    const newVideo = new Video({
      prompt: prompt,
      videoUrl: uploadResponse.secure_url,
      cloudinaryId: uploadResponse.public_id,
      user: userId,
    });

    const savedVideo = await newVideo.save();

    // 🔗 Add video ID to user's video list
    user.videos.push(savedVideo._id);
    await user.save();

    res.status(201).json({
      success: true,
      message: "Video generated and stored successfully.",
      data: savedVideo,
    });
  } catch (error) {
    console.error("Error generating/storing video:", error);
    res.status(500).json({ error: "Failed to store video data." ,error: error.message
    });
  }
};

// 📚 Get all generated videos with user info
export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: videos });
  } catch (error) {
    console.error("Error fetching videos:", error);
    res.status(500).json({ error: "Failed to fetch video data." });
  }
};

// 🗑️ Delete a video by ID and remove from Cloudinary
export const deleteVideo = async (req, res) => {
  const { id } = req.params;

  try {
    const video = await Video.findById(id);
    if (!video) {
      return res.status(404).json({ error: "Video not found." });
    }

    // ❌ Delete video from Cloudinary
    await cloudinary.uploader.destroy(video.cloudinaryId, {
      resource_type: "video",
    });

    // ❌ Remove video from user's list
    await User.findByIdAndUpdate(video.user, { $pull: { videos: id } });

    // ❌ Delete video from database
    await Video.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Video deleted successfully.",
    });
  } catch (error) {
    console.error("Error deleting video:", error);
    res.status(500).json({ error: "Failed to delete video data." });
  }
};
