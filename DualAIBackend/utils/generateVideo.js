import puppeteer from "puppeteer";
import { exec } from "child_process";
import fs from "fs";
import path from "path";

/**
 * 🎥 Generate video from a webpage using Puppeteer and FFmpeg
 * @param {string} url - URL of the webpage to capture frames
 * @param {string} outputDir - Directory to save the generated video
 * @param {number} duration - Duration of the video in seconds
 * @param {number} fps - Frames per second
 * @returns {Promise<string>} - Path of the generated video
 */
const generateVideo = async (url, outputDir, duration = 5, fps = 24) => {
  console.log("🚀 Starting video generation...");

  // Define paths
  const framesDir = path.join(outputDir, "frames");
  const videoPath = path.join(outputDir, `video_${Date.now()}.mp4`);

  // Create frames directory if not exists
  if (!fs.existsSync(framesDir)) {
    fs.mkdirSync(framesDir, { recursive: true });
  }

  // Launch Puppeteer
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });

  try {
    // Open the target URL
    console.log(`🌐 Navigating to URL: ${url}`);
    await page.goto(url, { waitUntil: "networkidle2" });

    // Capture frames
    const totalFrames = duration * fps;
    console.log(`📸 Capturing ${totalFrames} frames...`);
    for (let i = 0; i < totalFrames; i++) {
      const framePath = path.join(framesDir, `frame_${String(i).padStart(4, "0")}.png`);
      await page.screenshot({ path: framePath });
      await new Promise((r) => setTimeout(r, 1000 / fps)); // Delay between frames
    }

    await browser.close();
    console.log("✅ Frames captured successfully!");

    // Generate video using FFmpeg
    await createVideoFromFrames(framesDir, videoPath, fps);

    // Clean up frames directory
    fs.rmSync(framesDir, { recursive: true, force: true });
    console.log("🧹 Temporary frames deleted!");

    console.log(`🎥 Video generated: ${videoPath}`);
    return videoPath;
  } catch (error) {
    console.error("❌ Error generating video:", error.message);
    await browser.close();
    throw new Error("Failed to generate video.");
  }
};

/**
 * 📽️ Create video from captured frames using FFmpeg
 * @param {string} framesDir - Directory containing frame images
 * @param {string} outputPath - Path to save the generated video
 * @param {number} fps - Frames per second
 */
const createVideoFromFrames = (framesDir, outputPath, fps) => {
  return new Promise((resolve, reject) => {
    const ffmpegCommand = `
      ffmpeg -framerate ${fps} -i "${framesDir}/frame_%04d.png" 
      -c:v libx264 -pix_fmt yuv420p "${outputPath}"
    `;

    console.log("🛠️ Running FFmpeg to create video...");
    exec(ffmpegCommand, (error, stdout, stderr) => {
      if (error) {
        console.error("❌ FFmpeg error:", error.message);
        reject("Failed to generate video with FFmpeg.");
      } else {
        console.log("✅ Video created successfully!");
        resolve(outputPath);
      }
    });
  });
};

export default generateVideo;
