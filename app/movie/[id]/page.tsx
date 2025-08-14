import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getMovieDetails } from "@/lib/tmdb"
import { MovieDetailsContent } from "@/components/movie-details-content"
import { PageHeader } from "@/components/page-header"

interface MoviePageProps {
  params: {
    id: string
  }
}

async function MovieDetailsPage({ params }: MoviePageProps) {
  const movieId = Number.parseInt(params.id)

  if (isNaN(movieId)) {
    notFound()
  }

  try {
    const movie = await getMovieDetails(movieId)
    return (
      <div className="min-h-screen bg-background">
        <PageHeader title="Movie Details" />
        <MovieDetailsContent movie={movie} />
      </div>
    )
  } catch (error) {
    notFound()
  }
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader title="Movie Details" />
      <div className="flex items-center justify-center pt-20">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading movie details...</p>
        </div>
      </div>
    </div>
  )
}

export default function Page({ params }: MoviePageProps) {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <MovieDetailsPage params={params} />
    </Suspense>
  )
}
