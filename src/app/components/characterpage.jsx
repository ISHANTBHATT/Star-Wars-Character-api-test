"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";

import { fetchCharacters, getSpeciesFromUrl } from "@/lib/swapi";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useAuth } from "../context/auth-context";
import SearchFilters from "./searchFilters";
import CharacterCard from "./characterCard";
import CharacterModal from "./characterModal";
import Image from "next/image";

export default function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState([]);
  const [allSpecies, setAllSpecies] = useState([]);
  const [allCharacters, setAllCharacters] = useState([]);
  const { isAuthenticated, logout } = useAuth();
  const router = useRouter();

  const observerTarget = useRef(null);
  const searchTimeoutRef = useRef(null);

  // Fetch ALL species from SWAPI on mount
  useEffect(() => {
    const fetchAllSpecies = async () => {
      try {
        const speciesSet = new Set();
        let page = 1;
        let hasMoreSpecies = true;

        while (hasMoreSpecies) {
          const response = await fetch(
            `https://swapi.dev/api/species/?page=${page}`
          );

          if (!response.ok) break;

          const data = await response.json();

          data.results.forEach((species) => {
            speciesSet.add(species.name);
          });

          hasMoreSpecies = data.next !== null;
          page++;
        }

        setAllSpecies(Array.from(speciesSet).sort());
      } catch (err) {
        console.error("Failed to fetch species:", err);
      }
    };

    fetchAllSpecies();
  }, []);

  // Load initial characters
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    const loadInitialCharacters = async () => {
      try {
        setIsLoading(true);
        setError("");
        const response = await fetchCharacters(1);

        const charactersWithSpecies = await Promise.all(
          response.results.map(async (char) => {
            const species = await getSpeciesFromUrl(char.species);
            return { ...char, speciesData: species };
          })
        );

        setCharacters(charactersWithSpecies);
        setAllCharacters(charactersWithSpecies);

        const total = Math.ceil(response.count / 10);
        setTotalPages(total);
        setHasMore(1 < total);
      } catch (err) {
        setError("Failed to load characters. Please try again.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialCharacters();
  }, [isAuthenticated, router]);

  // Handle search and filter
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(async () => {
      if (searchTerm.trim() === "" && selectedSpecies.length === 0) {
        setCharacters(allCharacters);
        return;
      }

      try {
        setIsLoading(true);
        setError("");

        let allResults = [];
        let page = 1;
        let hasMorePages = true;

        // Fetch all pages when searching or filtering
        while (hasMorePages) {
          const searchParam =
            searchTerm.trim() !== ""
              ? `&search=${encodeURIComponent(searchTerm)}`
              : "";
          const response = await fetch(
            `https://swapi.dev/api/people/?page=${page}${searchParam}`
          );

          if (!response.ok) break;

          const data = await response.json();

          const charactersWithSpecies = await Promise.all(
            data.results.map(async (char) => {
              const species = await getSpeciesFromUrl(char.species);
              return { ...char, speciesData: species };
            })
          );

          allResults = [...allResults, ...charactersWithSpecies];

          hasMorePages = data.next !== null;
          page++;

          // Only fetch all pages if actively filtering/searching
          if (searchTerm.trim() === "" && selectedSpecies.length === 0) {
            hasMorePages = false;
          }
        }

        // Apply species filter
        const filtered = allResults.filter((char) => {
          const matchesSpecies =
            selectedSpecies.length === 0 ||
            (char.speciesData?.some((s) => selectedSpecies.includes(s)) ??
              false);
          return matchesSpecies;
        });

        setCharacters(filtered);
      } catch (err) {
        setError("Failed to filter characters.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchTerm, selectedSpecies, allCharacters]);

  // Load more characters function
  const loadMoreCharacters = useCallback(async () => {
    if (
      isFetchingMore ||
      !hasMore ||
      searchTerm.trim() !== "" ||
      selectedSpecies.length > 0
    ) {
      return;
    }

    try {
      setIsFetchingMore(true);
      const nextPage = currentPage + 1;
      const response = await fetchCharacters(nextPage);

      const charactersWithSpecies = await Promise.all(
        response.results.map(async (char) => {
          const species = await getSpeciesFromUrl(char.species);
          return { ...char, speciesData: species };
        })
      );

      setCharacters((prev) => [...prev, ...charactersWithSpecies]);
      setAllCharacters((prev) => [...prev, ...charactersWithSpecies]);

      setCurrentPage(nextPage);
      setHasMore(nextPage < totalPages);
    } catch (err) {
      setError("Failed to load more characters.");
      console.error(err);
    } finally {
      setIsFetchingMore(false);
    }
  }, [
    currentPage,
    totalPages,
    hasMore,
    isFetchingMore,
    searchTerm,
    selectedSpecies,
  ]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasMore &&
          !isFetchingMore &&
          searchTerm.trim() === "" &&
          selectedSpecies.length === 0
        ) {
          loadMoreCharacters();
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [
    hasMore,
    isFetchingMore,
    loadMoreCharacters,
    searchTerm,
    selectedSpecies,
  ]);

  // Function to get bento grid class for each item
  const getBentoClass = (index) => {
    const pattern = index % 7;
    switch (pattern) {
      case 0:
        return "md:col-span-2 md:row-span-2";
      case 3:
        return "md:col-span-2";
      case 6:
        return "md:col-span-2";
      default:
        return "";
    }
  };

  const handleCharacterClick = (character) => {
    setSelectedCharacter(character);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCharacter(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/10 to-background relative overflow-hidden">
      <div className="fixed inset-0 bg-[url('/images/2151768708.jpg')] opacity-20 pointer-events-none" />

      <main className="relative pt-24 pb-12 px-4">
        <div className="container mx-auto">
          {/* Search and Filters Section */}
          <div className="mb-8">
            <Card className="p-6 border-primary/30 bg-card/60 backdrop-blur-sm">
              <SearchFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedSpecies={selectedSpecies}
                onSpeciesChange={setSelectedSpecies}
                availableSpecies={allSpecies}
              />
            </Card>
          </div>

          {/* Error Display */}
          {error && (
            <Card className="p-4 bg-destructive/10 border-destructive/50 mb-6">
              <p className="text-sm text-destructive">{error}</p>
            </Card>
          )}

          {/* Loading State */}
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              {/* Results Count */}
              <div className="mb-6 text-sm text-muted-foreground">
                Showing {characters.length} characters
              </div>

              {/* No Results */}
              {characters.length === 0 ? (
                <Card className="p-8 text-center border-primary/20 bg-card/60 backdrop-blur-sm">
                  <p className="text-base text-muted-foreground">
                    No characters found matching your criteria.
                  </p>
                </Card>
              ) : (
                <>
                  {/* Bento Grid */}
                  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3 mb-12">
                    {characters.map((character, index) => (
                      <div
                        key={character.url}
                        className={`group/bento shadow-input row-span-1 flex flex-col justify-between rounded-xl border border-primary/30 bg-card/60 backdrop-blur-sm transition duration-200 hover:shadow-xl hover:border-primary/50 cursor-pointer ${getBentoClass(
                          index
                        )}`}
                        onClick={() => handleCharacterClick(character)}
                      >
                        <CharacterCard
                          character={character}
                          species={character.speciesData || []}
                          onClick={() => {}}
                          isBento={true}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Infinite Scroll Observer Target */}
                  {searchTerm.trim() === "" && selectedSpecies.length === 0 && (
                    <div ref={observerTarget} className="w-full py-4">
                      {isFetchingMore && (
                        <div className="flex items-center justify-center">
                          <Loader2 className="w-6 h-6 animate-spin text-primary" />
                          <span className="ml-2 text-sm text-muted-foreground">
                            Loading more characters...
                          </span>
                        </div>
                      )}

                      {!hasMore && characters.length > 0 && (
                        <div className="text-center text-sm text-muted-foreground">
                          All characters loaded
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </main>

      {/* Character Modal */}
      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          species={selectedCharacter.speciesData || []}
          isOpen={modalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
