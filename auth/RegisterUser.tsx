"use client";

import { register } from "@/src/redux/slices/registerSlice";
import { AppDispatch } from "@/src/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function RegisterScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { data, error } = useSelector((state: any) => state.register);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const API_TOKEN = localStorage.getItem("API_TOKEN");
  const isFormValid =
    username.length > 0 && email.length > 0 && password.length > 0;

  useEffect(() => {}, []);
  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (!isFormValid) return;

    await dispatch(
      register({
        username: username,
        email: email,
        password: password,
      }),
    );

    if (error) {
      toast.error(error, { position: "top-right" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">
        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Create an Account
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Register to start using the app
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Button */}
          <Button
            type="submit"
            disabled={!isFormValid}
            className={`w-full text-white font-medium py-2 rounded-md transition 
    ${isFormValid ? "bg-black hover:bg-gray-900" : "bg-gray-400 cursor-not-allowed"}
  `}
          >
            Register
          </Button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?
          <span
            className="text-purple-600 cursor-pointer hover:underline ml-1"
            onClick={() => router.push("login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
