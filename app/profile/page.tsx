"use client";
import { Button } from "@/components/ui/button";
import { AppDispatch, RootState } from "@/src/redux/store";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

function Profile() {
  const router = useRouter();

  const userDetails = localStorage.getItem("userDetails");
  const user = userDetails ? JSON.parse(userDetails) : null;

  return (
    <div className="px-10 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <span className="text-2xl font-bold text-black mb-4 flex flex-row items-center gap-5">
          Profile Information
          <img
            src="/profile_placeholder.png"
            width={50}
            height={50}
            alt="Picture of the author"
            className="rounded-full"
          />
        </span>
        <div className="space-y-4">
          <div>
            <label className="text-gray-600 text-sm">Name</label>
            <p className="text-black font-semibold capitalize">
              {user?.username}
            </p>
          </div>
          <div>
            <label className="text-gray-600 text-sm">Email</label>
            <p className="text-black font-semibold">{user?.email} </p>
          </div>
        </div>

        <Button
          className="mt-5 cursor-pointer hover:bg-black/70"
          onClick={() => router.push("edit-profile")}
        >
          Edit Profile
        </Button>
      </div>
    </div>
  );
}

export default Profile;
