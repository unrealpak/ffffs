"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, Search, Trash2, Edit3, Check, GripVertical, X, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { useFavorites } from "@/contexts/favorites-context"
import { Card, CardContent } from "@/components/ui/card"
import { getImageUrl } from "@/lib/tmdb"
import Link from "next/link"
import { useToast } from "@/contexts/toast-context"

export default function FavoritesPage() {
  const { favorites, removeFromFavorites, reorderFavorites, removeMultipleFavorites } = useFavorites()
  const { showToast } = useToast()
  const [isEditMode, setIsEditMode] = useState(false)
  const [selectedMovies, setSelectedMovies] = useState<number[]>([])
  const [draggedItem, setDraggedItem] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const [showTutorial, setShowTutorial] = useState(false)

  const handleRemoveFromFavorites = (movieId: number, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    removeFromFavorites(movieId)
  }

  const toggleEditMode = () => {
    if (!isEditMode && favorites.length > 0) {
      setShowTutorial(true)
    }
    setIsEditMode(!isEditMode)
    setSelectedMovies([])
  }

  const showHelpTutorial = () => {
    setShowTutorial(true)
  }

  const toggleMovieSelection = (movieId: number) => {
    setSelectedMovies((prev) => (prev.includes(movieId) ? prev.filter((id) => id !== movieId) : [...prev, movieId]))
  }

  const selectAllMovies = () => {
    setSelectedMovies(favorites.map((movie) => movie.id))
  }

  const deselectAllMovies = () => {
    setSelectedMovies([])
  }

  const removeSelectedMovies = () => {
    if (selectedMovies.length === 0) return

    removeMultipleFavorites(selectedMovies)
    showToast(`Removed ${selectedMovies.length} movie${selectedMovies.length !== 1 ? "s" : ""} from favorites`, "error")
    setSelectedMovies([])
  }

  const handleDragStart = (e: React.DragEvent, movieId: number, index: number) => {
    setDraggedItem(movieId)
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("text/html", e.currentTarget.outerHTML)
    e.currentTarget.style.opacity = "0.5"
  }

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.style.opacity = "1"
    setDraggedItem(null)
    setDragOverIndex(null)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    setDragOverIndex(index)
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()

    if (draggedItem === null) return

    const dragIndex = favorites.findIndex((movie) => movie.id === draggedItem)
    if (dragIndex !== -1 && dragIndex !== dropIndex) {
      reorderFavorites(dragIndex, dropIndex)
      showToast("Movie order updated", "success")
    }

    setDraggedItem(null)
    setDragOverIndex(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="My Favorites" />

      <AnimatePresence>
        {showTutorial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowTutorial(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-gradient-to-br from-card/95 to-card/90 backdrop-blur-lg border border-border/50 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/20">
                    <Info className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Edit Mode Guide</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTutorial(false)}
                  className="h-8 w-8 p-0 hover:bg-muted/50"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Select Movies</h4>
                    <p className="text-sm text-muted-foreground">
                      Click the circle on movie cards to select them. Use "Select All" for bulk operations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <GripVertical className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Drag to Reorder</h4>
                    <p className="text-sm text-muted-foreground">
                      Use the grip handle to drag and drop movies to rearrange your collection.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Trash2 className="h-3 w-3 text-red-500" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Remove Movies</h4>
                    <p className="text-sm text-muted-foreground">
                      Select movies and click "Remove" to delete multiple favorites at once.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => setShowTutorial(false)}
                className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300"
              >
                Got it, let's edit!
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-24 pb-32">
        <div className="container mx-auto px-6">
          {favorites.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <div className="max-w-md mx-auto space-y-6">
                <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
                  <Heart className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-foreground">No Favorites Yet</h2>
                  <p className="text-muted-foreground">
                    Start exploring movies and add them to your favorites to see them here.
                  </p>
                </div>
                <Button asChild className="mt-6">
                  <Link href="/search">
                    <Search className="h-4 w-4 mr-2" />
                    Discover Movies
                  </Link>
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center space-y-4"
              >
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold text-foreground">Your Favorite Movies</h2>
                  <p className="text-muted-foreground">
                    {favorites.length} movie{favorites.length !== 1 ? "s" : ""} in your collection
                  </p>
                </div>

                <div className="flex justify-center gap-4">
                  <Button
                    onClick={toggleEditMode}
                    variant={isEditMode ? "default" : "outline"}
                    className="transition-all duration-300"
                  >
                    {isEditMode ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Done Editing
                      </>
                    ) : (
                      <>
                        <Edit3 className="h-4 w-4 mr-2" />
                        Edit Collection
                      </>
                    )}
                  </Button>

                  <AnimatePresence>
                    {isEditMode && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex gap-2"
                      >
                        <Button
                          onClick={selectedMovies.length === favorites.length ? deselectAllMovies : selectAllMovies}
                          variant="outline"
                          size="sm"
                        >
                          {selectedMovies.length === favorites.length ? "Deselect All" : "Select All"}
                        </Button>

                        {selectedMovies.length > 0 && (
                          <Button
                            onClick={removeSelectedMovies}
                            variant="destructive"
                            size="sm"
                            className="bg-red-600 hover:bg-red-700"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove ({selectedMovies.length})
                          </Button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              <AnimatePresence>
                {isEditMode && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.8, x: 20 }}
                    className="fixed top-24 right-6 z-40"
                  >
                    <Button
                      onClick={showHelpTutorial}
                      size="sm"
                      className="rounded-full w-12 h-12 p-0 bg-primary/90 hover:bg-primary shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm"
                    >
                      <Info className="h-5 w-5" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
              >
                {favorites.map((movie, index) => (
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                      ease: [0.4, 0, 0.2, 1],
                    }}
                    whileHover={!isEditMode ? { y: -8, scale: 1.02 } : {}}
                    className={`group cursor-pointer relative ${isEditMode ? "select-none" : ""} ${
                      dragOverIndex === index ? "scale-105 z-10" : ""
                    }`}
                    draggable={isEditMode}
                    onDragStart={(e) => handleDragStart(e, movie.id, index)}
                    onDragEnd={handleDragEnd}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDrop={(e) => handleDrop(e, index)}
                  >
                    <AnimatePresence>
                      {isEditMode && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          className="absolute top-2 left-2 z-20 flex flex-col gap-2"
                        >
                          <button
                            onClick={() => toggleMovieSelection(movie.id)}
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                              selectedMovies.includes(movie.id)
                                ? "bg-primary border-primary text-primary-foreground"
                                : "bg-background/80 border-border hover:border-primary"
                            }`}
                          >
                            {selectedMovies.includes(movie.id) && <Check className="h-3 w-3" />}
                          </button>

                          <div className="p-1 rounded bg-background/80 backdrop-blur-sm cursor-grab active:cursor-grabbing">
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div onClick={isEditMode ? () => toggleMovieSelection(movie.id) : undefined}>
                      <Link
                        href={isEditMode ? "#" : `/movie/${movie.id}`}
                        className={isEditMode ? "pointer-events-none" : ""}
                      >
                        <Card
                          className={`overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 ${
                            selectedMovies.includes(movie.id)
                              ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                              : ""
                          } ${draggedItem === movie.id ? "opacity-50" : ""}`}
                        >
                          <CardContent className="p-0">
                            <div className="relative aspect-[2/3] overflow-hidden">
                              <motion.img
                                src={getImageUrl(movie.poster_path, "w400")}
                                alt={movie.title}
                                className="w-full h-full object-cover"
                                whileHover={!isEditMode ? { scale: 1.05 } : {}}
                                transition={{ duration: 0.3 }}
                              />
                              <div
                                className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
                                  isEditMode || selectedMovies.includes(movie.id)
                                    ? "opacity-100"
                                    : "opacity-0 group-hover:opacity-100"
                                }`}
                              />

                              {!isEditMode && (
                                <motion.button
                                  onClick={(e) => handleRemoveFromFavorites(movie.id, e)}
                                  className="absolute top-2 right-2 p-2 rounded-full bg-red-600/80 backdrop-blur-sm hover:bg-red-600 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.95 }}
                                >
                                  <Trash2 className="h-4 w-4 text-white" />
                                </motion.button>
                              )}

                              <div
                                className={`absolute bottom-0 left-0 right-0 p-4 text-white transition-transform duration-300 ${
                                  isEditMode || selectedMovies.includes(movie.id)
                                    ? "translate-y-0"
                                    : "transform translate-y-full group-hover:translate-y-0"
                                }`}
                              >
                                <h3 className="font-semibold text-sm mb-1 line-clamp-2">{movie.title}</h3>
                                <div className="flex items-center gap-2 text-xs text-gray-300">
                                  <span>{movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"}</span>
                                  <span>•</span>
                                  <span>★ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <AnimatePresence>
                {!isEditMode && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex justify-center gap-4 pt-8"
                  >
                    <Button asChild variant="outline">
                      <Link href="/">
                        <Heart className="h-4 w-4 mr-2" />
                        Discover More
                      </Link>
                    </Button>
                    <Button asChild>
                      <Link href="/search">
                        <Search className="h-4 w-4 mr-2" />
                        Search Movies
                      </Link>
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
