import ImagePig from "imagepig";

const generateImage = async (prompt) => {
  try {
    const imagepig = ImagePig(process.env.IMAGEPIG_API_KEY);

    const result = await imagepig.default(prompt);

    // ❗ data is a getter returning a Promise — so await it:
    const buffer = await result.data;

    // Convert buffer to Base64
    const base64 = buffer.toString("base64");

    const mimeType = result.mimeType || "image/jpeg";

    return `data:${mimeType};base64,${base64}`;
  } catch (error) {
    console.error("❌ Error generating image with ImagePig:", error);
    return null;
  }
};

export default generateImage;
