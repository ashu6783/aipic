import express from "express";
import router from "./routes/userRoute.js";
import connectDB from "./db/connectDB.js";
import { responseRoute } from "./routes/responseRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";

import cors from "cors";
import cookieParser from "cookie-parser";
import { videoRouter } from "./routes/videoRoutes.js";

const app = express();

// ✅ Enable CORS
app.use(
  cors({
    origin: "http://localhost:5173", // Frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // Allow cookies and tokens
  })
);


// ✅ Parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Parse cookies
app.use(cookieParser());

// ✅ Connect to the database
connectDB();

// 🌐 Basic route
app.get("/", (req, res) => {
  res.send("Hello World jdwufgliwhfw chwvecwgb");
});

console.log("Loaded URL:", process.env.MONGODB_URL);


// 🚀 Define routes
app.use("/api/auth", router);
app.use("/api/responses", responseRoute);
app.use("/api/images", imageRoutes);
app.use("/api/videos", videoRouter);

// 📡 Start the server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
