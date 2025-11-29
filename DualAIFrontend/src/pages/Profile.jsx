import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getUserProfile, LogoutUser, updateProfilePicture } from "../api/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {motion} from "framer-motion"
import EditPassword from "../components/EditPassword";

const Profile = () => {
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [profile, setProfile] = useState(null);
  const [loading,setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState("");
  // const [profileImage, setProfileImage] = useState("");
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  // 📚 Fetch User Profile Data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getUserProfile();
        setProfile(res.data);
        setPreview(res.data.profileImage); // Set existing profile image as preview
        toast.success("Profile fetched successfully!");
      } catch (error) {
        toast.error("Error fetching profile:", error);
      }
    };

    fetchProfile();
  }, []);

  // 📸 Handle Profile Image Preview and Set File
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfileImage(file);

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // 🚀 Upload New Profile Picture
  const handleUpload = async () => {
    setLoading(true);
    if (!profileImage) return toast.error("Please select an image");
    const formData = new FormData();
    formData.append("profileImage", profileImage);
    const token = localStorage.getItem("token");
    try {
      const res = await updateProfilePicture(formData, token);
      toast.success(res.data.message);
      // Update profile image after upload
      setProfile((prev) => ({
        ...prev,
        profileImage: res.data.profileImage,
      }));
      setPreview(res.data.profileImage);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error("Error uploading profile:", error);
      toast.error("Failed to upload profile image.");
    }
  };

  // 🔗 Redirect to Images Page
  const handleNavigateToImages = () => {
    navigate("/images");
  };

  // 🔗 Redirect to Chat Page
  const handleNavigateToChat = () => {
    navigate("/chat");
  };

  const handleLogout = async () => {
    try {
      await LogoutUser();
      localStorage.removeItem("token");
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error("Error logging out!");
      console.error("Error logging out:", error);
    }
    navigate("/login");
  };
  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-6 text-center">My Profile</h2>

        {profile ? (
          <div className="max-w-md mx-auto bg-white shadow-md rounded-2xl overflow-hidden border-2 border-gray-200 p-6">
            {/* 🖼️ Profile Image - Click to Upload */}
            <div className="flex justify-center relative">
              <label htmlFor="fileInput" className="cursor-pointer">
                <img
                  src={preview}
                  alt="Profile"
                  className="w-40 h-40 object-cover rounded-full border-2 border-gray-300 hover:opacity-80 transition duration-300"
                />
              </label>
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* 🙍‍♂️ User Info */}
            <div className="text-center mt-4">
              <h2 className="text-2xl font-bold text-gray-800">
                {profile.name}
              </h2>
              <p className="text-gray-500">{profile.email}</p>
              <div className="p-6">

      {/* Edit Password Button */}
      <p>
        
         <Link to="/reset-password/:token" className="flex items-center justify-center mx-auto my-1 text-blue-500 cursor-pointer">Forget Password</Link>
        </p>
    </div>
              <p
                className={`mt-2 px-4 py-1 text-sm rounded-full ${
                  profile.role === "admin"
                    ? "bg-red-100 text-red-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {profile.role === "admin" ? "Admin" : "User"}
              </p>
            </div>

            {/* 📸 Stats Section */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              {/* 🎨 Redirect to Images Page */}
              <div
                onClick={handleNavigateToImages}
                className="text-center bg-gray-100 p-4 rounded-lg cursor-pointer hover:bg-blue-100 transition duration-300"
              >
                <p className="text-lg font-bold text-gray-700">
                  {profile.generatedImage?.length || 0}
                </p>
                <p className="text-sm text-gray-500">Images Generated</p>
              </div>

              {/* 💬 Redirect to Chat Page */}
              <div
                onClick={handleNavigateToChat}
                className="text-center bg-gray-100 p-4 rounded-lg cursor-pointer hover:bg-green-100 transition duration-300"
              >
                <p className="text-lg font-bold text-gray-700">
                  {profile.responses?.length || 0}
                </p>
                <p className="text-sm text-gray-500">Chat Responses</p>
              </div>
            </div>

            {/* 🚀 Upload Button */}
            {profileImage && (
              <button
                onClick={handleUpload}
                className="mt-6 bg-blue-600 text-white px-4 py-2 rounded w-full cursor-pointer"
              >
                {loading ? "Uploading..." : "Upload Image"}
              </button>
            )}
            {user && (
              <button
                onClick={handleLogout}
                className="mt-6 bg-blue-600 text-white px-4 py-2 rounded w-full cursor-pointer"
              >
                Logout
              </button>
            )}
          </div>
        ) : (
          <p className="text-center text-gray-500">Loading profile...</p>
        )}
      </div>
    </>
  );
};

export default Profile;
