import axios from "axios";

const API_URL = "http://localhost:3000/api";

// 📝 Configure Axios to Include Cookies Automatically
axios.defaults.withCredentials = true;

// 🔐 User Registration
export const registerUser = async (data) => await axios.post(`${API_URL}/auth/signup`, data);

// 🔑 User Login
export const loginUser = async (data) => await axios.post(`${API_URL}/auth/login`, data);


// 📸 Upload profile picture
export const updateProfilePicture = async (data) => await axios.put(`${API_URL}/auth/profile-pic`, data);
export const getUserProfile = async () => await axios.get(`${API_URL}/auth/profile`, { withCredentials: true });
export const LogoutUser = async () => await axios.post(`${API_URL}/auth/logout`, { withCredentials: true });

// 🧠 Chatbot Response
export const getChatbotResponse = async (data) => await axios.post(`${API_URL}/responses`, data);

// 📥 Fetch Chat History
export const getChatHistory = async () =>
  await axios.get(`${API_URL}/responses/my`, { withCredentials: true });

// 📤 Save Chat
export const saveChat = async (data) =>
  await axios.post(`${API_URL}/responses`, data, {
    withCredentials: true,
  });
// 🗑️ Delete Chat
export const deleteChat = async (id) =>
  await axios.delete(`${API_URL}/responses/${id}`, {
    withCredentials: true,
  });


// 🖼️ Generate and fetch images
export const generateImage = async (data) => await axios.post(`${API_URL}/images/generate`, data);
export const deleteImage = async (data) => await axios.post(`${API_URL}/images/generate`, data);

export const getUserImages = async () => await axios.get(`${API_URL}/images`);
