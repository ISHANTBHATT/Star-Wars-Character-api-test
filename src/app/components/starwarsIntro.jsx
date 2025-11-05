"use client";

import { useState, useEffect } from "react";
import StarWarsOpeningCrawl from "./StarWarsOpeningCrawl";
import LoginForm from "./loginForm";

export default function StarWarsIntro() {
  const [showLogin, setShowLogin] = useState(false);
  const [hasSeenIntro, setHasSeenIntro] = useState(false);

  useEffect(() => {
    // Check if user has already seen the intro in this session
    const seenIntro = sessionStorage.getItem("seen_intro");
    if (seenIntro === "true") {
      setShowLogin(true);
      setHasSeenIntro(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem("seen_intro", "true");
    setShowLogin(true);
  };

  if (hasSeenIntro || showLogin) {
    return <LoginForm />;
  }

  return <StarWarsOpeningCrawl onComplete={handleIntroComplete} />;
}
