// "use client";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FaCheckCircle } from "react-icons/fa";

const Pricing = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Free Plan",
      price: "Free",
      features: ["✅ Basic Chat Features", "❌ Limited Image Generations"],
      popular: false,
    },
    {
      name: "Basic Plan",
      price: "$9.99/month",
      features: ["✅ Basic Chat Features", "✅ 100 Image Generations"],
      popular: false,
    },
    {
      name: "Pro Plan",
      price: "$19.99/month",
      features: [
        "✅ Advanced Chat Features",
        "✅ 500 Image Generations",
        "✅ Priority Support",
      ],
      popular: true,
    },
    {
      name: "Premium Plan",
      price: "$29.99/month",
      features: [
        "✅ Unlimited Chat Features",
        "✅ Unlimited Image Generations",
        "✅ 24/7 Support",
      ],
      popular: false,
    },
  ];

  // ✅ Handle Button Clicks
  const handleSubscribe = (plan) => {
    if (plan.name === "Free Plan") {
      navigate("/login"); // Redirect to login for free plan
    } else {
      navigate(`/payment?plan=${plan.name.toLowerCase().replace(" ", "-")}`);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-6 py-12 min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex flex-col items-center justify-center">
        {/* ✨ Heading Section */}
        <motion.h2
          className="text-5xl font-extrabold text-center mb-6 text-gray-800"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Choose Your Plan 🚀
        </motion.h2>
        <motion.p
          className="text-lg text-gray-600 text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Unlock AI-powered tools and enhance your experience with our flexible
          plans.
        </motion.p>

        {/* 💡 Pricing Cards */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`relative bg-white shadow-xl rounded-2xl border-2 ${
                plan.popular
                  ? "border-green-500"
                  : "border-gray-200"
              } p-8 text-center transition-all`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-green-500 text-white text-xs px-4 py-1 rounded-bl-lg">
                  🔥 Most Popular
                </div>
              )}
              <h3 className="text-3xl font-bold mb-4 text-gray-800">
                {plan.name}
              </h3>
              <p className="text-2xl font-semibold text-green-600 mb-6">
                {plan.price}
              </p>

              {/* ✅ Features */}
              <ul className="text-gray-600 space-y-3 mb-6 text-left">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-lg"
                  >
                    <FaCheckCircle className="text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* 🔥 Subscribe Button */}
              <button
                onClick={() => handleSubscribe(plan)}
                className={`w-full py-3 text-lg font-semibold rounded-xl transition-all ${
                  plan.popular
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : plan.name === "Free Plan"
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {plan.price === "Free" ? "Get Started" : "Subscribe"}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default Pricing;
