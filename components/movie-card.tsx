"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Star, Calendar, Heart } from "lucide-react"
import Link from "next/link"
import { type Movie, getImageUrl } from "@/lib/tmdb"
import { Card, CardContent } from "@/components/ui/card"
import { useFavorites } from "@/contexts/favorites-context"
import { useToast } from "@/contexts/toast-context"

interface MovieCardProps {
  movie: Movie
  index?: number
}

export function MovieCard({ movie, index = 0 }: MovieCardProps) {
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"

  const { isFavorite, toggleFavorite } = useFavorites()
  const { showFavoriteAdded, showFavoriteRemoved } = useToast()
  const isMovieFavorite = isFavorite(movie.id)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const wasFavorite = isMovieFavorite
    toggleFavorite(movie)

    if (wasFavorite) {
      showFavoriteRemoved(movie.title)
    } else {
      showFavoriteAdded(movie.title)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1],
      }}
      whileHover={{
        y: -12,
        scale: 1.05,
        rotateY: 2,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 20,
          duration: 0.4,
        },
      }}
      className="group cursor-pointer perspective-1000"
    >
      <Link href={`/movie/${movie.id}`}>
        <Card className="overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:bg-card/90 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 transform-gpu">
          <CardContent className="p-0">
            <div className="relative aspect-[2/3] overflow-hidden">
              <motion.img
                src={getImageUrl(movie.poster_path, "w400")}
                alt={movie.title}
                className="w-full h-full object-cover"
                whileHover={{
                  scale: 1.1,
                  filter: "brightness(1.1) contrast(1.05)",
                  transition: { duration: 0.5, ease: "easeOut" },
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 group-hover:shadow-[inset_0_0_20px_rgba(59,130,246,0.1)] transition-all duration-500 rounded-lg" />

              {/* Rating badge */}
              <motion.div
                className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.8)" }}
                transition={{ duration: 0.2 }}
              >
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-white text-xs font-medium">
                  {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                </span>
              </motion.div>

              <motion.button
                onClick={handleFavoriteClick}
                className="absolute top-2 left-2 p-2 rounded-full bg-black/70 backdrop-blur-sm hover:bg-black/80 transition-colors duration-200"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Heart
                  className={`h-4 w-4 transition-colors duration-200 ${
                    isMovieFavorite ? "fill-red-500 text-red-500" : "text-white hover:text-red-400"
                  }`}
                />
              </motion.button>

              <motion.div
                className="absolute bottom-0 left-0 right-0 p-4 text-white"
                initial={{ y: "100%", opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                  duration: 0.4,
                }}
              >
                <motion.h3
                  className="font-semibold text-sm mb-1 line-clamp-2 group-hover:text-primary group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.6)] transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  {movie.title}
                </motion.h3>
                <div className="flex items-center gap-2 text-xs text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                  <Calendar className="h-3 w-3" />
                  <span>{releaseYear}</span>
                </div>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
