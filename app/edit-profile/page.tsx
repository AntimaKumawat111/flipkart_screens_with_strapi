"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

function EditProfile() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");

  const userDetails = localStorage.getItem("userDetails");
  const user = userDetails ? JSON.parse(userDetails) : null;

  return (
    <div className=" px-3 py-2 md:px-10 md:py-8">
      <div className="bg-white rounded-lg shadow-md p-3 md:p-6">
        <span className=" font-bold text-black mb-4 flex flex-row items-center gap-0.5 md:gap-5 text-sm md:text-2xl">
          Edit Profile Information
          <img
            src="/profile_placeholder.png"
            width={50}
            height={50}
            alt="Picture of the author"
            className="rounded-full"
          />
        </span>
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-gray-600 text-sm">Name</label>
            <input
              type="text"
              placeholder="Enter new user name"
              value={user?.username}
              onChange={(e) => {
                setUserName(e.target.value);
              }}
              className="border border-gray-200 px-2 py-2 rounded-sm sm:w-1/2 lg:w-1/3 hover:bg-gray-300 text-sm text-black"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-gray-600 text-sm">Email</label>
            <input
              type="text"
              placeholder="Enter new email address"
              value={user?.email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              className="border border-gray-200 px-2 py-2 rounded-sm sm:w-1/2 lg:w-1/3 hover:bg-gray-300 text-sm text-black"
            />
          </div>
        </div>

        <Button className="mt-5 bg-black hover:bg-green-400 cursor-pointer">
          Save
        </Button>
      </div>
    </div>
  );
}

export default EditProfile;
