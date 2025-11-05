"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/auth-context";
import StarWarsOpeningCrawl from "./components/StarWarsOpeningCrawl";
import { Loader2 } from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  const handleIntroComplete = () => {
    // Redirect based on authentication status
    if (isAuthenticated) {
      router.push("/characters");
    } else {
      router.push("/login");
    }
  };

  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-yellow-300" />
      </div>
    );
  }

  // Always show the Star Wars opening crawl
  return <StarWarsOpeningCrawl onComplete={handleIntroComplete} />;
}
