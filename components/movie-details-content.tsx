"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Star, Calendar, Clock, Heart, Play, Share } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { type MovieDetails, getImageUrl } from "@/lib/tmdb"

interface MovieDetailsContentProps {
  movie: MovieDetails
}

export function MovieDetailsContent({ movie }: MovieDetailsContentProps) {
  const router = useRouter()
  const releaseYear = new Date(movie.release_date).getFullYear()
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "N/A"

  const handleBack = () => {
    router.back()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="pt-20 pb-8">
        {/* Hero Section */}
        <section className="relative h-[60vh] overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={getImageUrl(movie.backdrop_path, "original") || "/placeholder.svg"}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-end">
            <div className="container mx-auto px-6 pb-12">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBack}
                  className="flex items-center gap-2 text-white hover:bg-white/20"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col md:flex-row gap-8 items-end"
              >
                {/* Poster */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex-shrink-0"
                >
                  <img
                    src={getImageUrl(movie.poster_path, "w500") || "/placeholder.svg"}
                    alt={movie.title}
                    className="w-48 md:w-64 rounded-xl shadow-2xl"
                  />
                </motion.div>

                {/* Movie Info */}
                <div className="flex-1 space-y-4 text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    <h1 className="text-3xl md:text-5xl font-bold mb-2">{movie.title}</h1>
                    {movie.tagline && <p className="text-lg text-gray-300 italic mb-4">"{movie.tagline}"</p>}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-wrap items-center gap-4 text-gray-300"
                  >
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-white">{movie.vote_average.toFixed(1)}</span>
                      <span className="text-sm">({movie.vote_count.toLocaleString()} votes)</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{releaseYear}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{runtime}</span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-wrap gap-2"
                  >
                    {movie.genres.map((genre) => (
                      <Badge key={genre.id} variant="secondary" className="bg-white/20 text-white border-0">
                        {genre.name}
                      </Badge>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex items-center gap-4"
                  >
                    <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                      <Play className="h-5 w-5 mr-2 fill-current" />
                      Watch Trailer
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                    >
                      <Heart className="h-5 w-5 mr-2" />
                      Add to Favorites
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                    >
                      <Share className="h-5 w-5" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Details Section */}
        <section className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold mb-4">Overview</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">{movie.overview}</p>
              </motion.div>

              {/* Production Companies */}
              {movie.production_companies.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <h2 className="text-2xl font-bold mb-4">Production Companies</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {movie.production_companies.slice(0, 6).map((company) => (
                      <Card key={company.id} className="p-4">
                        <CardContent className="p-0 text-center">
                          {company.logo_path ? (
                            <>
                              <img
                                src={getImageUrl(company.logo_path, "w200") || "/placeholder.svg"}
                                alt={company.name}
                                className="h-12 mx-auto mb-2 object-contain dark:bg-white dark:p-2 dark:rounded-md dark:shadow-md"
                              />
                              <p className="text-sm font-medium">{company.name}</p>
                            </>
                          ) : (
                            <div className="h-12 mb-2 flex items-center justify-center">
                              <span className="text-sm font-bold text-center leading-tight">{company.name}</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="font-semibold text-lg">Movie Details</h3>

                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Status:</span>
                        <span className="ml-2 font-medium">{movie.status}</span>
                      </div>

                      <div>
                        <span className="text-muted-foreground">Original Language:</span>
                        <span className="ml-2 font-medium uppercase">{movie.original_language}</span>
                      </div>

                      <div>
                        <span className="text-muted-foreground">Budget:</span>
                        <span className="ml-2 font-medium">
                          {movie.budget > 0 ? `$${movie.budget.toLocaleString()}` : "N/A"}
                        </span>
                      </div>

                      <div>
                        <span className="text-muted-foreground">Revenue:</span>
                        <span className="ml-2 font-medium">
                          {movie.revenue > 0 ? `$${movie.revenue.toLocaleString()}` : "N/A"}
                        </span>
                      </div>

                      {movie.homepage && (
                        <div>
                          <span className="text-muted-foreground">Homepage:</span>
                          <a
                            href={movie.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 text-primary hover:underline"
                          >
                            Visit Website
                          </a>
                        </div>
                      )}

                      {movie.imdb_id && (
                        <div>
                          <span className="text-muted-foreground">IMDb:</span>
                          <a
                            href={`https://www.imdb.com/title/${movie.imdb_id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 text-primary hover:underline"
                          >
                            View on IMDb
                          </a>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
