import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { FaRobot, FaImage, FaUserCircle, FaMicrophone } from "react-icons/fa";
import { motion } from "framer-motion";

const Home = () => {
  const navigate = useNavigate();

  // 🔗 Redirect to respective pages
  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-bold leading-tight mb-4"
          >
            Welcome to AI ChatBot Suite!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-lg md:text-xl mb-8"
          >
            Unlock the power of AI - Generate stunning images, chat with our AI bot,
            create videos from text, and manage your profile effortlessly.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavigate("/services")}
            className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-blue-100 transition duration-300 cursor-pointer"
          >
            Explore Features
          </motion.button>
        </div>
      </motion.div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          🚀 Explore What You Can Do
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 🖼️ AI Image Generator */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition duration-300 cursor-pointer"
            onClick={() => handleNavigate("/images")}
          >
            <FaImage className="text-5xl text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              AI Image Generator
            </h3>
            <p className="text-gray-500">
              Create high-quality images based on your prompts instantly.
            </p>
          </motion.div>

      {/* 🎙️ Speech Recognition Tool */}
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition duration-300 cursor-pointer"
  onClick={() => handleNavigate("/chat")}
>
  <FaMicrophone className="text-5xl text-blue-500 mx-auto mb-4" />
  <h3 className="text-xl font-bold text-gray-700 mb-2">
    Speech Recognition Tool
  </h3>
  <p className="text-gray-500">
    Convert spoken words into text with real-time speech recognition powered by AI.
  </p>
</motion.div>


          {/* 💬 AI Chat */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition duration-300 cursor-pointer"
            onClick={() => handleNavigate("/chat")}
          >
            <FaRobot className="text-5xl text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">AI ChatBot</h3>
            <p className="text-gray-500">
              Engage with our intelligent chatbot and get instant responses.
            </p>
          </motion.div>

          {/* 🙍‍♂️ Profile Management */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white shadow-md rounded-lg p-6 text-center hover:shadow-lg transition duration-300 cursor-pointer"
            onClick={() => handleNavigate("/profile")}
          >
            <FaUserCircle className="text-5xl text-purple-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              Profile Management
            </h3>
            <p className="text-gray-500">
              Manage your account and update your profile details easily.
            </p>
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gray-100 py-16"
      >
        <div className="container mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of users already exploring the power of AI.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavigate("/pricing")}
            className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 cursor-pointer"
          >
            Start Now
          </motion.button>
        </div>
      </motion.div>

      {/* Footer Section */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} AI ChatBot Suite. All rights
            reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Home;
