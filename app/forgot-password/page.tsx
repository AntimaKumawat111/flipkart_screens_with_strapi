"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { login } from "@/src/redux/slices/loginSlice";
import { AppDispatch } from "@/src/redux/store";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { forgotPassword } from "@/src/redux/slices/forgotPasswordSlice";

function ForgotPassword() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleSubmitForm = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("email is", email);
    await dispatch(forgotPassword({ email: email }));
  };

  const isFormValid = email.length > 0;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Forgot Password</h2>
          <p className="text-gray-500 text-sm mt-1">
            Please fill the details if you forget the password
          </p>
        </div>

        <form onSubmit={handleSubmitForm} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <Button
            type="submit"
            className="w-full text-white py-2 rounded-md"
            disabled={!isFormValid}
          >
            Submit
          </Button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-3 ">
          Don't have an account?
          <span
            className="text-purple-600 cursor-pointer hover:underline ml-1"
            onClick={() => router.push("register")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
