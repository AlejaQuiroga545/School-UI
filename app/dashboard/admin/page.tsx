"use client";

export default function AdminDashboard() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-b from-white to-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center">
        <h1 className="text-3xl font-semibold text-gray-800 mb-4">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mb-6">
          Welcome, Administrator! Here you can manage users and settings.
        </p>
        <a
          href="/login"
          className="text-indigo-600 hover:underline font-medium"
        >
          Log out
        </a>
      </div>
    </div>
  );
}