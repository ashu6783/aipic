import React from "react";

const UserProfileCard = ({ user }) => {
    console.log(user)
  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-2xl overflow-hidden border-2 border-gray-200 p-6">
      {/* 🖼️ Profile Image */}
      <div className="flex justify-center">
        <img
          src={user.profileImage}
          alt="Profile"
          className="w-40 h-40 object-cover rounded-full border-2 border-gray-300"
        />
      </div>

      {/* 🙍‍♂️ User Info */}
      <div className="text-center mt-4">
        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-gray-500">{user.email}</p>
        <p
          className={`mt-2 px-4 py-1 text-sm rounded-full ${
            user.role === "admin" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"
          }`}
        >
          {user.role === "admin" ? "Admin" : "User"}
        </p>
      </div>

      {/* 📸 Stats Section */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="text-center bg-gray-100 p-4 rounded-lg">
          <p className="text-lg font-bold text-gray-700">{user.generatedImage?.length || 0}</p>
          <p className="text-sm text-gray-500">Images Generated</p>
        </div>

        <div className="text-center bg-gray-100 p-4 rounded-lg">
          <p className="text-lg font-bold text-gray-700">{user.responses?.length || 0}</p>
          <p className="text-sm text-gray-500">Chat Responses</p>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
