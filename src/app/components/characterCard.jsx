"use client";
import React, { useId } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CharacterCard({
  character,
  species,
  onClick,
  isBento = false,
}) {
  const id = useId();

  const imageId =
    Math.abs(
      character.name.split("").reduce((a, b) => a + b.charCodeAt(0), 0)
    ) % 80;

  // Species-based color schemes
  const getSpeciesColors = (speciesName) => {
    const speciesLower = speciesName?.toLowerCase() || "unknown";

    const colorMap = {
      human: {
        gradient: "from-blue-500/30 to-cyan-500/30",
        badge: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
        glow: "shadow-blue-500/20",
      },
      droid: {
        gradient: "from-gray-500/30 to-slate-600/30",
        badge: "bg-gray-500/20 text-gray-300 border border-gray-500/30",
        glow: "shadow-gray-500/20",
      },
      wookiee: {
        gradient: "from-amber-600/30 to-orange-700/30",
        badge: "bg-amber-600/20 text-amber-400 border border-amber-600/30",
        glow: "shadow-amber-600/20",
      },
      rodian: {
        gradient: "from-green-500/30 to-emerald-600/30",
        badge: "bg-green-500/20 text-green-400 border border-green-500/30",
        glow: "shadow-green-500/20",
      },
      hutt: {
        gradient: "from-lime-500/30 to-yellow-600/30",
        badge: "bg-lime-500/20 text-lime-400 border border-lime-500/30",
        glow: "shadow-lime-500/20",
      },
      yoda: {
        gradient: "from-emerald-500/30 to-teal-600/30",
        badge:
          "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
        glow: "shadow-emerald-500/20",
      },
      twi: {
        gradient: "from-purple-500/30 to-pink-600/30",
        badge: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
        glow: "shadow-purple-500/20",
      },
      ewok: {
        gradient: "from-yellow-600/30 to-amber-700/30",
        badge: "bg-yellow-600/20 text-yellow-400 border border-yellow-600/30",
        glow: "shadow-yellow-600/20",
      },
      sullustan: {
        gradient: "from-rose-500/30 to-red-600/30",
        badge: "bg-rose-500/20 text-rose-400 border border-rose-500/30",
        glow: "shadow-rose-500/20",
      },
      default: {
        gradient: "from-violet-500/30 to-indigo-600/30",
        badge: "bg-violet-500/20 text-violet-400 border border-violet-500/30",
        glow: "shadow-violet-500/20",
      },
    };

    // Find matching color scheme
    for (const [key, colors] of Object.entries(colorMap)) {
      if (speciesLower.includes(key)) {
        return colors;
      }
    }

    return colorMap.default;
  };

  const colors = getSpeciesColors(species[0]);

  // Bento grid version - simplified layout for grid items
  if (isBento) {
    return (
      <motion.div
        layoutId={`card-${character.name}-${id}`}
        className={`flex flex-col h-full w-full relative bg-gradient-to-br ${colors.gradient} p-4 rounded-lg`}
      >
        <Image
          src="/images/noise.webp"
          alt="Background"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 -z-10 opacity-5"
        />

        {/* Character Image with Gradient Overlay */}
        <motion.div
          layoutId={`image-${character.name}-${id}`}
          className={`relative flex-1 w-full overflow-hidden rounded-lg bg-gradient-to-br ${colors.gradient} mb-4`}
        >
          <img
            width={400}
            height={300}
            src={`https://picsum.photos/400/300?random=${imageId}`}
            alt={character.name}
            className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>

        {/* Card Content */}
        <div className="transition duration-200 group-hover/bento:translate-x-2 ">
          <motion.h3
            layoutId={`title-${character.name}-${id}`}
            className="font-sans font-bold text-lg text-foreground mb-2"
          >
            {character.name}
          </motion.h3>

          <motion.div
            layoutId={`description-${character.name}-${id}`}
            className="space-y-1"
          >
            <p className="text-sm text-muted-foreground">
              Height: {character.height} cm
            </p>
            <p className="text-sm text-muted-foreground">
              Birth Year: {character.birth_year}
            </p>

            {species.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {species.map((s, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-1 text-xs rounded-full font-medium ${colors.badge}`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // Original card layout for regular grid (if needed elsewhere)
  return (
    <motion.div
      layoutId={`card-${character.name}-${id}`}
      onClick={() => onClick(character)}
      className={`overflow-hidden rounded-xl cursor-pointer hover:border-accent transition-all duration-300 hover:shadow-lg ${colors.glow} bg-card/60 backdrop-blur-sm border border-primary/30`}
    >
      <div className="flex gap-4 flex-col w-full">
        {/* Character Image with Gradient Overlay */}
        <motion.div
          layoutId={`image-${character.name}-${id}`}
          className={`relative h-60 w-full overflow-hidden bg-gradient-to-br ${colors.gradient}`}
        >
          <img
            width={400}
            height={300}
            src={`https://picsum.photos/400/300?random=${imageId}`}
            alt={character.name}
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>

        {/* Card Content */}
        <div className="flex justify-center items-center flex-col px-4 pb-4">
          <motion.h3
            layoutId={`title-${character.name}-${id}`}
            className="font-medium text-accent text-xl text-center md:text-left"
          >
            {character.name}
          </motion.h3>
          <motion.p
            layoutId={`description-${character.name}-${id}`}
            className="text-muted-foreground text-xs text-center md:text-left"
          >
            {species.length > 0 ? species[0] : "Unknown Species"}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
