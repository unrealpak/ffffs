"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X } from "lucide-react"
import { MenuBar } from "@/components/menu-bar"
import { MovieCard } from "@/components/movie-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { searchMovies, type Movie } from "@/lib/tmdb"
import { useDebounce } from "@/hooks/use-debounce"
import { PageHeader } from "@/components/page-header"

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)

  const debouncedQuery = useDebounce(query, 500)

  const handleSearch = useCallback(async (searchQuery: string, pageNum = 1) => {
    if (!searchQuery.trim()) {
      setMovies([])
      setHasSearched(false)
      return
    }

    setLoading(true)
    try {
      const response = await searchMovies(searchQuery, pageNum)
      if (pageNum === 1) {
        setMovies(response.results)
      } else {
        setMovies((prev) => [...prev, ...response.results])
      }
      setTotalPages(response.total_pages)
      setHasSearched(true)
    } catch (error) {
      console.error("Search failed:", error)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debouncedQuery) {
      setPage(1)
      handleSearch(debouncedQuery, 1)
    }
  }, [debouncedQuery, handleSearch])

  const loadMore = () => {
    if (page < totalPages && !loading) {
      const nextPage = page + 1
      setPage(nextPage)
      handleSearch(debouncedQuery, nextPage)
    }
  }

  const clearSearch = () => {
    setQuery("")
    setMovies([])
    setHasSearched(false)
    setPage(1)
  }

  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="Search Movies" />

      {/* Main Content */}
      <main className="pt-24 pb-32">
        <div className="container mx-auto px-6">
          {/* Search Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto mb-12"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for movies..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-12 pr-12 py-6 text-lg rounded-2xl border-2 focus:border-primary transition-colors"
              />
              {query && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 rounded-full hover:bg-muted"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Search Stats */}
            {hasSearched && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-center text-muted-foreground"
              >
                {movies.length > 0 ? (
                  <p>
                    Found {movies.length} movies for "{debouncedQuery}"
                  </p>
                ) : (
                  <p>No movies found for "{debouncedQuery}"</p>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* Loading State */}
          <AnimatePresence>
            {loading && movies.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-center items-center py-12"
              >
                <div className="text-center space-y-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                  <p className="text-muted-foreground">Searching movies...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Empty State */}
          {!hasSearched && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center py-20"
            >
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
                  <Search className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-semibold text-foreground">Discover Movies</h2>
                <p className="text-muted-foreground">
                  Search through thousands of movies to find your next favorite film.
                </p>
              </div>
            </motion.div>
          )}

          {/* No Results */}
          {hasSearched && movies.length === 0 && !loading && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
                  <Search className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-semibold text-foreground">No Results Found</h2>
                <p className="text-muted-foreground">Try searching with different keywords or check your spelling.</p>
              </div>
            </motion.div>
          )}

          {/* Search Results */}
          {movies.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 mb-8">
                {movies.map((movie, index) => (
                  <MovieCard key={`${movie.id}-${index}`} movie={movie} index={index % 12} />
                ))}
              </div>

              {/* Load More Button */}
              {page < totalPages && (
                <div className="text-center">
                  <Button onClick={loadMore} disabled={loading} size="lg" className="min-w-32">
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                        Loading...
                      </div>
                    ) : (
                      "Load More"
                    )}
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </main>

      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 sm:hidden">
        <MenuBar />
      </div>
    </div>
  )
}
