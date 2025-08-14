import { Suspense } from "react"
import { PageHeader } from "@/components/page-header"
import { MenuBar } from "@/components/menu-bar"
import { HeroSection } from "@/components/hero-section"
import { MovieSection } from "@/components/movie-section"
import { getPopularMovies, getTrendingMovies, getTopRatedMovies, getNowPlayingMovies } from "@/lib/tmdb"

async function MovieHomepage() {
  try {
    const [popularMovies, trendingMovies, topRatedMovies, nowPlayingMovies] = await Promise.all([
      getPopularMovies(),
      getTrendingMovies(),
      getTopRatedMovies(),
      getNowPlayingMovies(),
    ])

    const heroMovies = trendingMovies.results.slice(0, 5)

    return (
      <div className="min-h-screen bg-background">
        <PageHeader title="CineDiscover" />

        {/* Main Content */}
        <main className="pt-24 pb-32">
          <div className="container mx-auto px-6 space-y-12">
            {/* Hero Section */}
            <HeroSection movies={heroMovies} />

            {/* Movie Sections */}
            <MovieSection title="Trending Now" movies={trendingMovies.results} />
            <MovieSection title="Popular Movies" movies={popularMovies.results} />
            <MovieSection title="Top Rated" movies={topRatedMovies.results} />
            <MovieSection title="Now Playing" movies={nowPlayingMovies.results} />
          </div>
        </main>

        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 sm:hidden">
          <MenuBar />
        </div>
      </div>
    )
  } catch (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Unable to load movies</h2>
          <p className="text-muted-foreground">Please check your connection and try again.</p>
        </div>
      </div>
    )
  }
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="CineDiscover" />

      {/* Main Content with same structure as loaded state */}
      <main className="pt-24 pb-32">
        <div className="container mx-auto px-6 space-y-12">
          {/* Hero Section Skeleton */}
          <div className="relative h-96 bg-muted rounded-xl animate-pulse">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-xl" />
            <div className="absolute bottom-8 left-8 space-y-4">
              <div className="h-8 w-64 bg-muted-foreground/20 rounded animate-pulse" />
              <div className="h-4 w-96 bg-muted-foreground/20 rounded animate-pulse" />
              <div className="h-10 w-32 bg-muted-foreground/20 rounded animate-pulse" />
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {[1, 2, 3, 4, 5].map((dot) => (
                <div key={dot} className="w-2 h-2 bg-muted-foreground/20 rounded-full animate-pulse" />
              ))}
            </div>
          </div>

          {/* Movie Sections Skeletons */}
          {[1, 2, 3, 4].map((section) => (
            <div key={section} className="space-y-6">
              <div className="h-8 w-48 bg-muted rounded animate-pulse" />
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {[1, 2, 3, 4, 5, 6].map((card) => (
                  <div key={card} className="space-y-3">
                    <div className="aspect-[2/3] bg-muted rounded-lg animate-pulse" />
                    <div className="h-4 bg-muted rounded animate-pulse" />
                    <div className="h-3 w-16 bg-muted rounded animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 sm:hidden">
        <MenuBar />
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <MovieHomepage />
    </Suspense>
  )
}
