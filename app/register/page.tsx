"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import axios from "axios";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showRoles, setShowRoles] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const totalSteps = 3;

  const handleNext = () => {
    if (step === 1) {
      if (
        !formData.name ||
        !formData.email ||
        !formData.password ||
        !formData.confirmPassword
      ) {
        toast.error("Please fill all required fields.");
        return;
      }
      if (formData.password.length < 8) {
        toast.warning("Password must be at least 8 characters long.");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        toast.error("Passwords do not match.");
        return;
      }
    }

    if (step === 2 && !formData.role) {
      toast.warning("Please select a role.");
      return;
    }

    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.post("/api/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      Swal.fire({
        icon: "success",
        title: "Account created successfully",
        text: `Welcome, ${res.data.user.name}!`,
        confirmButtonColor: "#4f46e5",
      }).then(() => router.push("/login"));
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.error || "Something went wrong");
      } else {
        toast.error("Network error");
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-b from-white to-gray-100 px-4">
      <ToastContainer position="top-right" />
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-10 space-y-6">
        <h2 className="text-center text-2xl font-semibold mb-6">
          Create your account
        </h2>

        {/* Step indicator */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex-1 text-center relative">
              <div
                className={`mx-auto w-8 h-8 flex items-center justify-center rounded-full border-2 ${
                  step >= num
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "border-gray-300 text-gray-400"
                }`}
              >
                {num}
              </div>
              {num < 3 && (
                <div
                  className={`absolute top-4 left-[calc(50%+16px)] w-[calc(100%-32px)] h-[2px] ${
                    step > num ? "bg-indigo-600" : "bg-gray-200"
                  }`}
                />
              )}
              <p
                className={`mt-2 text-sm ${
                  step === num ? "text-indigo-600 font-medium" : "text-gray-400"
                }`}
              >
                {num === 1 ? "Basic Info" : num === 2 ? "Role" : "Verify"}
              </p>
            </div>
          ))}
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full name
                  </label>
                  <input
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email address
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-500"
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="w-5 h-5" />
                      ) : (
                        <EyeIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Must be at least 8 characters with letters and numbers
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Confirm password
                  </label>
                  <div className="relative">
                    <input
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      placeholder="Confirm password"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-3 text-gray-500"
                    >
                      {showConfirm ? (
                        <EyeSlashIcon className="w-5 h-5" />
                      ) : (
                        <EyeIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Select your role
              </label>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowRoles(!showRoles)}
                  className="w-full bg-white px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 flex justify-between items-center"
                >
                  {formData.role || "Choose a role"}
                  <svg
                    className={`w-5 h-5 transform transition-transform duration-300 ${
                      showRoles ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <AnimatePresence>
                  {showRoles && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg"
                    >
                      {["Student", "Administrator"].map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => {
                            setFormData({ ...formData, role });
                            setShowRoles(false);
                          }}
                          className={`w-full text-left px-4 py-2 hover:bg-indigo-50 transition ${
                            formData.role === role
                              ? "bg-indigo-100 text-indigo-700"
                              : ""
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="text-center space-y-4">
              <p className="text-gray-600">Please verify your information:</p>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                <p>
                  <strong>Name:</strong> {formData.name}
                </p>
                <p>
                  <strong>Email:</strong> {formData.email}
                </p>
                <p>
                  <strong>Role:</strong> {formData.role}
                </p>
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex flex-col space-y-4 mt-10">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="w-full py-3 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all font-medium"
              >
                Back
              </button>
            )}
            {step < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                className="w-full py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-all font-medium shadow-sm"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-all font-medium shadow-sm"
              >
                {loading ? "Registering..." : "Submit"}
              </button>
            )}
          </div>
        </form>

        <p className="text-center text-sm mt-8 text-gray-500">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-indigo-600 hover:underline font-medium"
          >
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}