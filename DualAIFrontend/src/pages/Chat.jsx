import { useState, useEffect, useRef } from "react";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaPaperPlane,
  FaRegCopy,
  FaVolumeUp,
  FaTrash,
} from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  getChatbotResponse,
  getChatHistory,
  saveChat,
  deleteChat,
} from "../api/api";
import toast from "react-hot-toast";

const Chat = () => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  // 📥 Fetch chat history on load
  useEffect(() => {
    const fetchChats = async () => {
      try {
        const res = await getChatHistory(); // GET /api/responses
        setChatHistory(res.data);
      } catch (error) {
        toast.error("Error fetching chat history!");
        console.error("Error fetching chats:", error);
      }
    };

    fetchChats();
  }, []);

  // 🎙️ Initialize Speech Recognition
  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        toast.success("🎙️ Listening...");
      };

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        setIsListening(false);
        toast.success("✅ Voice converted to text!");
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        toast.error("❌ Error with speech recognition!");
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    } else {
      toast.error("Speech recognition not supported in your browser.");
    }
  }, []);

  // 📨 Handle sending a new message
  const handleSend = async () => {
    if (!message.trim()) return;

    try {
      setLoading(true); // Show loading spinner
      // Get response from chatbot
      const res = await getChatbotResponse({ prompt: message });
      const newChat = {
        prompt: message,
        content: res.data.data.content,
        createdAt: new Date().toISOString(),
      };

      // Save new chat in backend
      const savedChat = await saveChat(newChat);

      // Update chat history
      setChatHistory([...chatHistory, savedChat.data.data]);
      setSelectedChat(savedChat.data.data);
      toast.success("Response received!");
      setMessage("");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Error getting chatbot response"
      );
      console.error("Error getting chatbot response:", error);
    } finally {
      setLoading(false); // Hide loading spinner
    }
  };

  // 🗑️ Handle deleting a chat
  const handleDelete = async (id) => {
    try {
      await deleteChat(id);
      setChatHistory(chatHistory.filter((chat) => chat._id !== id));
      setSelectedChat(null);
      toast.success("Chat deleted successfully!");
    } catch (error) {
      toast.error("Error deleting chat!");
      console.error("Error deleting chat:", error);
    }
  };

  // 📋 Copy response to clipboard
  const handleCopyResponse = (response) => {
    navigator.clipboard.writeText(response);
    toast.success("Response copied to clipboard!");
  };

  // 🔊 Speak the bot's response
  const handleSpeakResponse = (response) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel(); // Stop speaking
      setIsSpeaking(false);
      toast.success("🛑 Speech stopped!");
    } else {
      const speech = new SpeechSynthesisUtterance(response);
      speech.lang = "en-US";
      speech.rate = 1;
      speech.pitch = 1;
      speech.volume = 1;

      speech.onend = () => setIsSpeaking(false); // Reset when finished
      window.speechSynthesis.speak(speech);
      setIsSpeaking(true);
      toast.success("🔊 Reading the response...");
    }
  };

  // 🎙️ Start voice recording
  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    } else {
      toast.error("Speech recognition not available.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex h-[90vh] bg-gray-100">
        {/* 📚 Sidebar - Dynamic & Responsive */}
        <Sidebar
          items={chatHistory}
          onSelectItem={(item) => {
            setSelectedChat(item);
            setIsSidebarOpen(false);
          }}
          onDeleteItem={handleDelete}
          itemType="chat"
        />

        {/* 📝 Chat Window */}
        <div
          className={`flex-grow flex flex-col bg-white p-6 transition-all duration-300 ${
            isSidebarOpen ? " md:flex" : "w-full"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Chat with AI</h2>
          </div>

          {/* Chat Display Area */}
          <div className="flex-grow overflow-y-auto h-48 space-y-4 p-4 border rounded-lg bg-gray-50">
            {loading ? (
              <div className="flex items-center justify-center text-gray-500">
                <AiOutlineLoading3Quarters className="animate-spin mr-2" />
                Generating response...
              </div>
            ) : selectedChat ? (
              <div className="p-4 bg-white rounded shadow-md">
                {/* User Message */}
                <div className="mb-4">
                  <p className="font-semibold">🧑‍💬 You:</p>
                  <p className="text-gray-700">{selectedChat.prompt}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    📅 {new Date(selectedChat.createdAt).toLocaleString()}
                  </p>
                </div>

                {/* Bot Response */}
                <div className="flex justify-between items-start bg-gray-100 p-3 rounded-lg">
                  <div>
                    <p className="font-semibold text-blue-600">🤖 AI:</p>
                    <p className="text-gray-800">{selectedChat.content}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleCopyResponse(selectedChat.content)}
                      className="ml-2 text-blue-500 text-sm hover:text-blue-700"
                    >
                      <FaRegCopy className="inline mr-1" />
                    </button>
                    <button
                      onClick={() => handleSpeakResponse(selectedChat.content)}
                      className="ml-2 text-green-500 text-sm hover:text-green-700"
                    >
                      {isSpeaking ? (
                        <>
                          <FaMicrophoneSlash className="inline mr-1" /> 
                        </>
                      ) : (
                        <>
                          <FaVolumeUp className="inline mr-1" /> 
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">
                Select a chat or send a new message!
              </p>
            )}
          </div>

          {/* 🎙️ Speech Indicator */}
          {isListening && (
            <div className="text-green-600 text-sm text-center mt-2">
              🎤 Listening... Speak now!
            </div>
          )}

          {/* Input & Send Button */}
          <div className="mt-4 flex">
            <textarea
              className="w-full p-2 border rounded-lg resize-none"
              name="prompt"
              rows="2"
              placeholder="Type your message or press 🎙️ to speak..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button
              onClick={handleSend}
              className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {loading ? (
                <AiOutlineLoading3Quarters className="animate-spin inline mr-1" />
              ) : (
                <FaPaperPlane className="inline mr-1" />
              )}
            </button>
            <button
              onClick={startListening}
              className="ml-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              {isListening ? (
                <>
                  <FaMicrophoneSlash className="inline mr-1" />
                </>
              ) : (
                <>
                  <FaMicrophone className="inline mr-1" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chat;
