"use client"

import { motion } from "framer-motion"
import { Film, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  const router = useRouter()

  const handleBack = () => {
    router.back()
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-6 max-w-md mx-auto px-6"
      >
        <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
          <Film className="h-12 w-12 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Movie Not Found</h1>
          <p className="text-muted-foreground">The movie you're looking for doesn't exist or has been removed.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={handleBack} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
          <Button asChild>
            <Link href="/">
              <Film className="h-4 w-4 mr-2" />
              Browse Movies
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
