"use client";

export default function StudentDashboard() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-b from-white to-indigo-50">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center">
        <h1 className="text-3xl font-semibold text-indigo-700 mb-4">
          Student Dashboard
        </h1>
        <p className="text-gray-600 mb-6">
          Welcome, Student! Here you can view your courses and progress.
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