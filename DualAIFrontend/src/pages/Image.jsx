import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getUserImages, deleteImage, generateImage } from "../api/api";
import toast from "react-hot-toast";
import ImageCard from "../components/ImageCard";
import { FaMicrophone, FaTimesCircle, FaTrashAlt } from "react-icons/fa";
import {  MdCategory } from "react-icons/md";
import { RiAiGenerate } from "react-icons/ri";

import { AiOutlinePicture } from "react-icons/ai";

const Images = () => {
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [prompt, setPrompt] = useState("");
  const [resolution, setResolution] = useState("1024x1024");
  const [color, setColor] = useState("full-color");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // 📥 Fetch images on load
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await getUserImages();
        setImages(res.data.data);
        setFilteredImages(res.data.data);
      } catch (error) {
        toast.error("Error fetching images!");
        console.error("Error fetching images:", error);
      }
    };

    fetchImages();
  }, []);

  // 🎨 Handle Category Filter
  useEffect(() => {
    if (selectedCategory) {
      const filtered = images.filter(
        (img) => img.category === selectedCategory
      );
      setFilteredImages(filtered);
    } else {
      setFilteredImages(images);
    }
  }, [selectedCategory, images]);

  // 🎤 Speech-to-Text for Prompt
  const handleSpeechInput = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onstart = () => {
      setIsListening(true);
      toast("🎤 Listening... Speak now!");
    };

    recognition.onresult = (event) => {
      const spokenText = event.results[0][0].transcript;
      setPrompt(spokenText);
      toast.success(`✅ Recognized: "${spokenText}"`);
    };

    recognition.onerror = () => {
      toast.error("❌ Error with speech recognition.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  };

  // 📸 Handle Generate Image
  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt!");
      return;
    }

    try {
      setLoading(true);
      const res = await generateImage({
        prompt,
        category: selectedCategory || "None",
        resolution,
        color,
      });
      const newImage = res.data.data;
      const updatedImages = [newImage, ...images];
      setImages(updatedImages);
      setFilteredImages(updatedImages);
      toast.success("🎉 Image generated successfully!");
      setPrompt(""); // Reset after generation
    } catch (error) {
      toast.error("Error generating image!");
      console.error("Error generating image:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🗑️ Handle Delete Image
  const handleDelete = async (id) => {
    try {
      await deleteImage(id);
      const updatedImages = images.filter((img) => img._id !== id);
      setImages(updatedImages);
      setFilteredImages(updatedImages);
      toast.success("Image deleted successfully!");
    } catch (error) {
      toast.error("Error deleting image!");
      console.error("Error deleting image:", error);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex h-screen bg-gray-100">
        {/* 📚 Sidebar */}
        <Sidebar
          items={filteredImages}
          onDeleteItem={handleDelete}
          itemType="image"
        />

        {/* 🖼️ Main Content */}
        <div className="flex-grow flex flex-col bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              <AiOutlinePicture className="inline-block mr-2" />
              Generated Images
            </h2>
          </div>

          {/* 🎨 Grid Layout for Images */}
          <div className="flex-grow overflow-y-auto space-y-4 p-4 border rounded-lg bg-gray-50">
            {filteredImages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredImages.map((image) => (
                  <ImageCard key={image._id} image={image} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center">
                No images found. Try a different filter!
              </p>
            )}
          </div>

          {/* 📸 Generate Image Input */}
          <div className="mt-4 flex flex-wrap items-center gap-4 p-4 border rounded-lg bg-white">
            {/* 🎯 Prompt Input */}
            <div className="relative w-3xl  sm:w-auto flex-1">
              <input
                type="text"
                placeholder="✨ Enter a creative prompt..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className=" p-3 pr-12 border border-gray-300 rounded-xl bg-white focus:ring-1 focus:ring-green-500 focus:border-green-500 transition-all duration-300 outline-none"
              />
              <button
                onClick={handleSpeechInput}
                className={`absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 ${
                  isListening ? "text-red-500 animate-pulse" : "hover:text-green-500"
                }`}
              >
                {isListening ? <FaTimesCircle size={20} /> : <FaMicrophone size={20} />}
              </button>
            </div>

            {/* 📚 Category Dropdown */}
            <div className="relative">
              <MdCategory className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 p-3 border border-gray-300 rounded-xl bg-white focus:ring-1 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">📂 Select Category</option>
                <option value="nature">🌿 Nature</option>
                <option value="art">🎨 Art</option>
                <option value="tech">💻 Technology</option>
              </select>
            </div>

            {/* 📏 Resolution Dropdown */}
            <div className="relative">
              <AiOutlinePicture className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <select
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                className="pl-10 p-3 border border-gray-300 rounded-xl bg-white focus:ring-1 focus:ring-green-500 focus:border-green-500"
              >
                <option value="1024x1024">🖼️ 1024x1024</option>
                <option value="512x512">🔍 512x512</option>
                <option value="256x256">📱 256x256</option>
              </select>
            </div>

            {/* 🎨 Color Dropdown */}
            <div className="relative">
              <MdCategory className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="pl-10 p-3 border border-gray-300 rounded-xl bg-white focus:ring-1 focus:ring-green-500 focus:border-green-500"
              >
                <option value="full-color">🌈 Color</option>
                <option value="black-and-white">⚫️⚪️ Black & White</option>
              </select>
            </div>

            {/* ⚡ Generate Button */}
            <button
              onClick={handleGenerateImage}
              disabled={loading}
              className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold rounded-xl transition-all duration-300 ${
                loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
              }`}
            >
              {loading ? "⏳ Generating..." : <RiAiGenerate size={20} />}
              {loading ? "" : "🚀 Generate"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Images;
