"use client";

import { useState, useEffect, useMemo } from "react";
import { fetchHomeworld } from "@/lib/swapi";
import { formatDate } from "@/lib/date-utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { X, Loader2 } from "lucide-react";

export default function CharacterModal({
  character,
  species,
  onClose,
  isOpen,
}) {
  const [homeworld, setHomeworld] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Generate consistent image ID based on character name
  const imageId = useMemo(() => {
    return (
      Math.abs(
        character.name.split("").reduce((a, b) => a + b.charCodeAt(0), 0)
      ) % 80
    );
  }, [character.name]);

  useEffect(() => {
    if (isOpen && character.homeworld) {
      setIsLoading(true);
      fetchHomeworld(character.homeworld)
        .then(setHomeworld)
        .catch(() => setHomeworld(null))
        .finally(() => setIsLoading(false));
    }
  }, [isOpen, character.homeworld]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <Card
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border-primary/30 bg-card/95 backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Image */}
        <CardHeader className="relative border-b border-primary/20 pb-6">
          <div className="absolute top-4 right-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 rounded-full hover:bg-accent hover:text-white"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Character Image */}
          <div className="mb-4">
            <img
              src={`https://picsum.photos/400/300?random=${imageId}`}
              alt={character.name}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <CardTitle className="text-3xl pr-12 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {character.name}
          </CardTitle>
          <CardDescription className="text-sm">
            {species.join(", ") || "Unknown Species"}
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6 space-y-6">
          {/* Physical Attributes */}
          <section className="space-y-4">
            <h3 className="font-semibold text-lg text-accent flex items-center gap-2">
              <span className="w-1 h-5 bg-accent rounded-full" />
              Physical Attributes
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
                <p className="text-xs text-muted-foreground mb-1">Height</p>
                <p className="text-xl font-bold text-accent">
                  {character.height} cm
                </p>
              </div>
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
                <p className="text-xs text-muted-foreground mb-1">Mass</p>
                <p className="text-xl font-bold text-accent">
                  {character.mass} kg
                </p>
              </div>
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
                <p className="text-xs text-muted-foreground mb-1">Birth Year</p>
                <p className="text-xl font-bold text-accent">
                  {character.birth_year}
                </p>
              </div>
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
                <p className="text-xs text-muted-foreground mb-1">Gender</p>
                <p className="text-lg font-semibold capitalize">
                  {character.gender}
                </p>
              </div>
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
                <p className="text-xs text-muted-foreground mb-1">Films</p>
                <p className="text-lg font-semibold">
                  {character.films.length}
                </p>
              </div>
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg hover:bg-primary/20 transition-colors">
                <p className="text-xs text-muted-foreground mb-1">Date Added</p>
                <p className="text-sm font-medium">
                  {formatDate(character.created)}
                </p>
              </div>
            </div>
          </section>

          {/* Appearance */}
          <section className="space-y-4">
            <h3 className="font-semibold text-lg text-accent flex items-center gap-2">
              <span className="w-1 h-5 bg-accent rounded-full" />
              Appearance
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-secondary/20 rounded-lg border border-secondary/30">
                <p className="text-xs text-muted-foreground mb-1">Hair Color</p>
                <p className="text-sm font-medium capitalize">
                  {character.hair_color}
                </p>
              </div>
              <div className="p-3 bg-secondary/20 rounded-lg border border-secondary/30">
                <p className="text-xs text-muted-foreground mb-1">Skin Color</p>
                <p className="text-sm font-medium capitalize">
                  {character.skin_color}
                </p>
              </div>
              <div className="p-3 bg-secondary/20 rounded-lg border border-secondary/30">
                <p className="text-xs text-muted-foreground mb-1">Eye Color</p>
                <p className="text-sm font-medium capitalize">
                  {character.eye_color}
                </p>
              </div>
              <div className="p-3 bg-secondary/20 rounded-lg border border-secondary/30">
                <p className="text-xs text-muted-foreground mb-1">Species</p>
                <p
                  className="text-sm font-medium truncate"
                  title={species.join(", ")}
                >
                  {species.join(", ") || "Unknown"}
                </p>
              </div>
            </div>
          </section>

          {/* Homeworld */}
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : homeworld ? (
            <section className="space-y-4">
              <h3 className="font-semibold text-lg text-accent flex items-center gap-2">
                <span className="w-1 h-5 bg-accent rounded-full" />
                Homeworld: {homeworld.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Terrain</p>
                  <p className="text-sm font-medium capitalize">
                    {homeworld.terrain}
                  </p>
                </div>
                <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Climate</p>
                  <p className="text-sm font-medium capitalize">
                    {homeworld.climate}
                  </p>
                </div>
                <div className="p-4 bg-accent/10 border border-accent/30 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">
                    Population
                  </p>
                  <p className="text-sm font-medium">
                    {homeworld.population.toLocaleString()}
                  </p>
                </div>
              </div>
            </section>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
