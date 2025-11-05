"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useAuth } from "../context/auth-context";
import { useRouter } from "next/navigation";
import BurgerMenu from "./BurgerMenu";

export default function Navbar() {
  const { isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.push("/");
  };
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/40 border-b border-primary/20">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Left Navigation Links */}
        <div className="">
          <BurgerMenu />
        </div>

        {/* Center Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <div className="text-center">
            <Image
              src="/images/sw_logo.png"
              alt="Logo"
              width={100}
              height={100}
              className="mx-auto"
            />
          </div>
        </div>

        {/* Right Authentication Button */}
        <button
          onClick={handleLogout}
          className="px-8 py-2 border-2 border-primary/50 text-white rounded-full bg-transparent hover:border-accent transition-all font-medium"
        >
          {isAuthenticated ? "Log out" : "Log in"}
        </button>
      </div>
    </nav>
  );
}
