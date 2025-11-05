"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export default function SearchFilters({
  searchTerm,
  onSearchChange,
  selectedSpecies,
  onSpeciesChange,
  availableSpecies,
}) {
  const setSelectedSpecies = onSpeciesChange;

  const toggleSpecies = (species) => {
    setSelectedSpecies(
      selectedSpecies.includes(species)
        ? selectedSpecies.filter((s) => s !== species)
        : [...selectedSpecies, species]
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium">Search Characters</label>
        <Input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="mt-1 text-sm"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Filter by Species</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {availableSpecies.map((species) => (
            <Button
              key={species}
              variant={
                selectedSpecies.includes(species) ? "default" : "outline"
              }
              size="sm"
              onClick={() => toggleSpecies(species)}
              className="text-xs h-auto py-1 px-2"
            >
              {species}
              {selectedSpecies.includes(species) && (
                <X className="w-3 h-3 ml-1" />
              )}
            </Button>
          ))}
        </div>
      </div>

      {(searchTerm || selectedSpecies.length > 0) && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            onSearchChange("");
            onSpeciesChange([]);
          }}
          className="text-xs w-full"
        >
          Clear Filters
        </Button>
      )}
    </div>
  );
}
