import mongoose from "mongoose";

// Define the response schema
const responseSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: [true, "Response content is required"],
    },
    prompt: {
      type: String,
      required: [true, "Prompt used to generate the response is required"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required to generate the response"],
    },
  },
  {
    timestamps: true,
  }
);

// Create and export the model
const Response = mongoose.model("Response", responseSchema);
export default Response;
