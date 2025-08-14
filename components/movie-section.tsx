"use client"

import { motion } from "framer-motion"
import { MovieCard } from "./movie-card"
import type { Movie } from "@/lib/tmdb"

interface MovieSectionProps {
  title: string
  movies: Movie[]
  className?: string
}

export function MovieSection({ title, movies, className = "" }: MovieSectionProps) {
  return (
    <section className={`space-y-6 min-h-[280px] ${className}`}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <h2 className="text-2xl font-bold text-foreground mb-4">{title}</h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.slice(0, 12).map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </section>
  )
}
