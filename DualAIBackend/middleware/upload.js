import multer from "multer";

// Multer config to store image in memory as a buffer
const storage = multer.memoryStorage(); // ✅ Stores image in buffer (for base64 conversion)

const upload = multer({ storage });

export default upload;
