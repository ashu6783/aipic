import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const PaymentForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const plan = searchParams.get("plan");

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  // Handle form input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Simulate payment submission
  const handlePayment = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate payment process
    setTimeout(() => {
      alert(`Payment for ${plan} was successful! 🎉`);
      navigate("/profile");
    }, 1500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-96">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Payment for {plan || "Selected Plan"} 💳
        </h2>

        <form onSubmit={handlePayment} className="space-y-4">
          {/* Card Number */}
          <div>
            <label className="block text-lg font-semibold mb-2">
              Card Number
            </label>
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>

          {/* Expiry Date */}
          <div>
            <label className="block text-lg font-semibold mb-2">
              Expiry Date
            </label>
            <input
              type="text"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="MM/YY"
              required
            />
          </div>

          {/* CVV */}
          <div>
            <label className="block text-lg font-semibold mb-2">CVV</label>
            <input
              type="text"
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="123"
              required
            />
          </div>

          {/* Pay Button */}
          <button
            type="submit"
            className={`w-full py-3 text-lg font-semibold rounded-lg text-white transition-all ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
            disabled={loading}
          >
            {loading ? "Processing..." : `Pay for ${plan}`}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentForm;
