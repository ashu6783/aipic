import { FaDownload, FaCalendarAlt, FaFileImage } from "react-icons/fa";

const ImageCard = ({ image }) => {
  if (!image) {
    return (
      <div className="p-4 bg-white rounded-lg shadow-md flex items-center justify-center">
        <p className="text-gray-500 flex items-center gap-2">
          <FaFileImage className="text-2xl text-gray-400" />
          Select an image to view details.
        </p>
      </div>
    );
  }

  // Function to handle image download
// Function to handle image download
const handleDownload = async () => {
  try {
    const response = await fetch(image.imageUrl);
    const blob = await response.blob();

    // Create a temporary URL for the blob
    const blobUrl = URL.createObjectURL(blob);

    // Create an <a> tag to trigger download
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `${image.prompt.replace(/\s+/g, "_")}.jpg`; // Set filename
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error("Error downloading the image:", error);
  }
};


  return (
    <div className="bg-white shadow-md rounded-lg p-4 relative">
      {/* 🖼️ Image Preview */}
      <img
        src={image.imageUrl}
        alt={image.prompt}
        className="w-full h-60 object-cover rounded-md"
      />

      {/* 📝 Prompt */}
      <span className="mt-2 text-xs text-wrap text-gray-600 flex items-start gap-2 ">
        <FaFileImage className="text-blue-500" /> <strong>Prompt:</strong>{" "}
        {image.prompt}
      </span>

      {/* 📅 Date & Time */}
      <p className="text-xs text-gray-400 mt-1 flex items-center gap-2">
        <FaCalendarAlt className="text-green-500" />
        {new Date(image.createdAt).toLocaleString()}
      </p>

      {/* ⬇️ Download Button */}
      <button
        onClick={handleDownload}
        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center gap-2"
      >
        <FaDownload /> Download Image
      </button>
    </div>
  );
};

export default ImageCard;
