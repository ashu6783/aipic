import React, { useState } from "react";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import toast from "react-hot-toast";

const Sidebar = ({ items, onSelectItem, onDeleteItem, itemType }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle sidebar visibility
  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Menu Button (Visible on md and smaller) */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 bg-gray-800 text-white p-2 rounded-lg"
      >
        {isOpen ? <IoMdClose size={24} /> : <IoMdMenu size={24} />}
      </button>

      {/* Sidebar - Visible on md and larger, toggle on smaller screens */}
      <div
        className={`fixed md:relative top-0 left-0 h-full bg-gray-800 text-white p-4 w-64 md:w-1/4 overflow-y-auto transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:block`}
      >
        <h2 className="text-lg font-bold mb-4">
          {itemType === "chat" ? "Chat History" : "Generated Images"}
        </h2>

        {/* No Items Available */}
        {items.length === 0 && (
          <p className="text-gray-400">
            {itemType === "chat" ? "No chats yet..." : "No images yet..."}
          </p>
        )}

        {/* List of Items */}
        {items.map((item) => (
          <div
            key={item._id}
            className="py-2 ps-2 pr-5 mb-2 bg-gray-700 rounded cursor-pointer hover:bg-gray-600 flex justify-between items-center"
          >
            {/* Select Item */}
            <div
              className="flex flex-col cursor-pointer w-full"
              onClick={() => onSelectItem(item)}
            >
              <p className="text-sm font-semibold truncate">
                {itemType === "chat" ? `🧑‍💬 ${item.prompt}` : "🖼️ Image"}
              </p>
              <p className="text-xs text-gray-400">
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </div>

            {/* Delete Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteItem(item._id);
              }}
              className="text-red-500 text-sm hover:text-red-700"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      {/* Overlay when sidebar is open on mobile */}
      {isOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden w-1/2 p-5"
        >
          <h2 className="text-lg font-bold mb-4">
            {itemType === "chat" ? "Chat History" : "Generated Images"}
          </h2>

          {/* No Items Available */}
          {items.length === 0 && (
            <p className="text-gray-500">
              {itemType === "chat" ? "No chats yet..." : "No images yet..."}
            </p>
          )}

          {/* List of Items */}
          {items.map((item) => (
            <div
              key={item._id}
              className="p-2 mb-2 bg-gray-700 rounded cursor-pointer hover:bg-gray-600 flex justify-between items-center"
            >
              {/* Select Item */}
              <div
                className="flex flex-col cursor-pointer w-full"
                onClick={() => onSelectItem(item)}
              >
                <p className="text-sm text-gray-400 py-1 font-semibold truncate">
                  {itemType === "chat" ? `🧑‍💬 ${item.prompt}` : "🖼️ Image"}
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
              </div>

              {/* Delete Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteItem(item._id);
                }}
                className="text-red-500 text-sm hover:text-red-700"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Sidebar;
