"use client";
import { Github } from "lucide-react";
import Image from "next/image";

export default function Banner() {
  return (
    <div className="relative min-h-screen w-full z-10">
      <Image
        src="/images/bg-1.jpg"
        alt="Background"
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 -z-10 opacity-100"
      />

      {/* Main Content */}
      <div className="relative z-10 flex items-center min-h-screen">
        <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 w-full lg:max-w-xl">
            {/* Logo */}
            <div className="space-y-2">
              <Image
                src="/images/sw_logo.png"
                alt="Logo"
                width={200}
                height={100}
                className="object-contain w-full h-auto"
              />
            </div>

            {/* Description */}
            <p className="text-gray-300 leading-relaxed text-sm">
              Hi, Ishant here! 👋 I’m really excited to share this project
              assignment with you. It’s been a great learning experience working
              on it — blending creativity, functionality, and clean design to
              deliver something I’m proud of. I hope you enjoy exploring the
              site as much as I enjoyed building it. Feel free to dive into the
              code on GitHub to see how everything comes together behind the
              scenes. Your feedback is always welcome and appreciated! 🚀
            </p>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => {
                  window.scrollBy({
                    top: 650,
                    behavior: "smooth",
                  });
                }}
                className="px-10 py-3 border-2 border-white text-white rounded-full hover:border-primary/50 hover:bg-primary/50 hover:text-white transition-all font-medium uppercase text-sm"
              >
                EXPLORE
              </button>
              <a
                href="https://github.com/ISHANTBHATT/Star-Wars-Character-api-test"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all font-medium uppercase text-sm"
              >
                <Github className="inline-block mr-2" /> GITHUB
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Background Texture Overlay */}
      <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
    </div>
  );
}
