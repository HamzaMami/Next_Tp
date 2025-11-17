"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem("token");
    if (token) {
      router.push("/dashboard");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Welcome to TP Auth
          </h1>
          <p className="text-gray-600 mb-8">
            Authentication system built with Next.js and MongoDB
          </p>

          <div className="space-y-4">
            <Link
              href="/login"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 block text-center"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-4 rounded-lg transition duration-200 block text-center"
            >
              Create Account
            </Link>
          </div>

          <div className="mt-8 text-sm text-gray-500">
            <p>Test your authentication system</p>
          </div>
        </div>
      </div>
    </div>
  );
}
