import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const servicesData = [
  {
    id: 1,
    title: "AI Chatbot Integration",
    description:
      "Enhance customer engagement by integrating an AI-powered chatbot that provides real-time responses and assistance.",
    icon: "🤖",
  },
  {
    id: 2,
    title: "Image Generation AI",
    description:
      "Generate high-quality images from text prompts using AI models like Stable Diffusion and DALL·E.",
    icon: "🖼️",
  },
  {
    id: 3,
    title: "Task Management System",
    description:
      "Organize, track, and prioritize tasks efficiently with a powerful task management system.",
    icon: "✅",
  },
  {
    id: 4,
    title: "Social Media Platform",
    description:
      "Create a fully functional social media platform with features like posts, comments, likes, and real-time messaging.",
    icon: "📱",
  },
  {
    id: 5,
    title: "Payment Gateway Integration",
    description:
      "Seamlessly integrate secure payment gateways to manage subscriptions and payments.",
    icon: "💳",
  },
  {
    id: 6,
    title: "Dashboard & Analytics",
    description:
      "Track user activity and analyze business performance with a comprehensive dashboard.",
    icon: "📊",
  },
];

const cardVariants = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  whileHover: { scale: 1.05, transition: { duration: 0.3 } },
};

const Services = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 py-12">
        <div className="container mx-auto px-6">
          {/* Title Animation */}
          <motion.h2
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-4xl font-bold text-center text-blue-600 mb-12"
          >
            🚀 Our Software Features
          </motion.h2>

          {/* Card Grid with Framer Motion */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="initial"
            animate="animate"
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {servicesData.map((service) => (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover="whileHover"
                className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center hover:shadow-xl transition-all"
              >
                <div className="text-6xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Services;
