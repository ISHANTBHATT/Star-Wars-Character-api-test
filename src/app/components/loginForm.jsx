"use client";

import React from "react";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/auth-context";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/characters");
      } else {
        setError("Invalid credentials. Try user@starwars.com / password123");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-b from-slate-950 via-red-950 to-slate-950">
      {/* Decorative glow effect */}
      <div className="absolute inset-0 bg-radial-gradient from-red-600/20 via-transparent to-transparent opacity-40" />

      <div className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center px-4 py-8">
        {/* Left side - Darth Vader silhouette area */}
        <div className="hidden lg:flex w-1/2 h-full items-center justify-center">
          <div className="relative w-full h-[650px]">
            {/* Red glow effect background */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-800 rounded-full blur-3xl opacity-30 animate-pulse" />
            {/* Darth Vader silhouette placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* <div className="text-red-500/30 text-9xl font-bold">⚡</div> */}
              <Image
                src="/images/Darth_vader.webp"
                alt="Darth Vader Silhouette"
                layout="fill"
                objectFit="contain"
                className="opacity-100"
              />
            </div>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="w-full max-w-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Card container with semi-transparent background */}
              <div className="bg-gradient-to-br from-red-900/60 to-red-950/60 backdrop-blur-sm border border-red-700/40 rounded-2xl p-8 shadow-2xl">
                {/* Header */}
                <h1 className="text-white text-center font-bold text-xl sm:text-2xl mb-8 tracking-wider">
                  Star Wars Explorer
                </h1>
                {/* Email Input */}
                <div className="mb-4">
                  <Input
                    type="email"
                    placeholder="user@starwars.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white text-slate-900 border-0 rounded-lg px-4 py-3 placeholder-slate-500 focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>

                <div className="mb-6">
                  <Input
                    type="password"
                    placeholder="password123"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white text-slate-900 border-0 rounded-lg px-4 py-3 placeholder-slate-500 focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
                >
                  {isLoading ? "Logging in..." : "Login"}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
              <div className="bg-muted/50 p-2 sm:p-3 rounded-md text-xs space-y-1">
                <p className="font-semibold">Demo Credentials:</p>
                <p>Email: user@starwars.com</p>
                <p>Password: password123</p>
              </div>

              {/* Footer text */}
              <p className="text-center text-red-400/80 text-sm font-medium tracking-wide">
                Do not underestimate the power of the dark side.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
