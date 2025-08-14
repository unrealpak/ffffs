"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Play, Info, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { type Movie, getImageUrl } from "@/lib/tmdb"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

interface HeroSectionProps {
  movies: Movie[]
}

export function HeroSection({ movies }: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying || movies.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, movies.length])

  const currentMovie = movies[currentIndex]
  if (!currentMovie) return null

  const releaseYear = new Date(currentMovie.release_date).getFullYear()

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % movies.length)
    setIsAutoPlaying(false)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <section
      className="relative h-[60vh] overflow-hidden rounded-2xl mb-12 group"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentMovie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <img
            src={getImageUrl(currentMovie.backdrop_path, "original") || "/placeholder.svg"}
            alt={currentMovie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {movies.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-6 top-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-110">
              <ChevronLeft className="h-5 w-5" />
            </div>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-6 top-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-110">
              <ChevronRight className="h-5 w-5" />
            </div>
          </button>
        </>
      )}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMovie.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="max-w-3xl space-y-6"
            >
              <div className="space-y-3">
                <motion.h1
                  className="text-4xl md:text-6xl font-bold text-white leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  {currentMovie.title}
                </motion.h1>

                <motion.div
                  className="flex items-center gap-4 text-gray-300 text-base"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{currentMovie.vote_average.toFixed(1)}</span>
                  </div>
                  <span>•</span>
                  <span>{releaseYear}</span>
                </motion.div>
              </div>

              <motion.p
                className="text-gray-200 text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {currentMovie.overview.length > 200
                  ? `${currentMovie.overview.substring(0, 200)}...`
                  : currentMovie.overview}
              </motion.p>

              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <Button className="bg-white text-black hover:bg-gray-200 font-semibold px-6 py-3">
                  <Play className="h-5 w-5 mr-2 fill-current" />
                  Watch Trailer
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black bg-transparent px-6 py-3"
                >
                  <Info className="h-5 w-5 mr-2" />
                  More Info
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {movies.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {movies.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
