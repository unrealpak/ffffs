const TMDB_API_KEY = "fc3c44d44d41974d2bc967b92aa503ce"
const TMDB_BASE_URL = "https://api.themoviedb.org/3"
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p"

export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  genre_ids: number[]
  adult: boolean
  original_language: string
  original_title: string
  popularity: number
  video: boolean
}

export interface MovieResponse {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}

export interface Genre {
  id: number
  name: string
}

export interface MovieDetails extends Movie {
  genres: Genre[]
  runtime: number
  budget: number
  revenue: number
  status: string
  tagline: string
  homepage: string
  imdb_id: string
  production_companies: Array<{
    id: number
    name: string
    logo_path: string | null
    origin_country: string
  }>
}

// Helper function to build API URLs
function buildApiUrl(endpoint: string, params: Record<string, string | number> = {}) {
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`)
  url.searchParams.append("api_key", TMDB_API_KEY)

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value.toString())
  })

  return url.toString()
}

// Helper function to build image URLs
export function getImageUrl(
  path: string | null,
  size: "w200" | "w300" | "w400" | "w500" | "w780" | "original" = "w500",
) {
  if (!path) return "/abstract-movie-poster.png"
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`
}

// Fetch popular movies
export async function getPopularMovies(page = 1): Promise<MovieResponse> {
  const url = buildApiUrl("/movie/popular", { page })
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch popular movies")
  }

  return response.json()
}

// Fetch trending movies
export async function getTrendingMovies(timeWindow: "day" | "week" = "week"): Promise<MovieResponse> {
  const url = buildApiUrl(`/trending/movie/${timeWindow}`)
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch trending movies")
  }

  return response.json()
}

// Fetch top rated movies
export async function getTopRatedMovies(page = 1): Promise<MovieResponse> {
  const url = buildApiUrl("/movie/top_rated", { page })
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch top rated movies")
  }

  return response.json()
}

// Search movies
export async function searchMovies(query: string, page = 1): Promise<MovieResponse> {
  const url = buildApiUrl("/search/movie", { query, page })
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to search movies")
  }

  return response.json()
}

// Get movie details
export async function getMovieDetails(movieId: number): Promise<MovieDetails> {
  const url = buildApiUrl(`/movie/${movieId}`)
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch movie details")
  }

  return response.json()
}

// Get movie genres
export async function getGenres(): Promise<{ genres: Genre[] }> {
  const url = buildApiUrl("/genre/movie/list")
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch genres")
  }

  return response.json()
}

// Get now playing movies
export async function getNowPlayingMovies(page = 1): Promise<MovieResponse> {
  const url = buildApiUrl("/movie/now_playing", { page })
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch now playing movies")
  }

  return response.json()
}

// Get upcoming movies
export async function getUpcomingMovies(page = 1): Promise<MovieResponse> {
  const url = buildApiUrl("/movie/upcoming", { page })
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error("Failed to fetch upcoming movies")
  }

  return response.json()
}
