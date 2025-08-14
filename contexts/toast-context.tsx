"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Check, Heart, Star, Sparkles, HeartOff } from "lucide-react"

interface Toast {
  id: string
  message: string
  type: "success" | "info" | "error" | "favorite-added" | "favorite-removed"
  duration?: number
}

interface ToastContextType {
  showToast: (message: string, type?: Toast["type"], duration?: number) => void
  showFavoriteAdded: (movieTitle: string) => void
  showFavoriteRemoved: (movieTitle: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string, type: Toast["type"] = "info", duration = 3000) => {
      const id = Math.random().toString(36).substr(2, 9)
      const toast: Toast = { id, message, type, duration }

      setToasts((prev) => [...prev, toast])

      if (duration > 0) {
        setTimeout(() => removeToast(id), duration)
      }
    },
    [removeToast],
  )

  const showFavoriteAdded = useCallback(
    (movieTitle: string) => {
      showToast(`Added "${movieTitle}" to favorites`, "favorite-added", 3000)
    },
    [showToast],
  )

  const showFavoriteRemoved = useCallback(
    (movieTitle: string) => {
      showToast(`Removed "${movieTitle}" from favorites`, "favorite-removed", 3000)
    },
    [showToast],
  )

  const value = {
    showToast,
    showFavoriteAdded,
    showFavoriteRemoved,
  }

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] space-y-3 max-w-sm">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
        ))}
      </AnimatePresence>
    </div>
  )
}

function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  const getIcon = () => {
    switch (toast.type) {
      case "favorite-added":
        return <Heart className="h-5 w-5 fill-current" />
      case "favorite-removed":
        return <HeartOff className="h-5 w-5" />
      case "success":
        return <Check className="h-5 w-5" />
      case "info":
        return <Star className="h-5 w-5" />
      case "error":
        return <X className="h-5 w-5" />
      default:
        return <Check className="h-5 w-5" />
    }
  }

  const getStyles = () => {
    switch (toast.type) {
      case "favorite-added":
        return {
          bg: "bg-gradient-to-b from-background/90 to-background/70",
          border: "border-green-400/30",
          glow: "shadow-green-500/20",
          accent: "bg-green-400/10",
          iconColor: "text-green-400",
          glowColor: "rgba(34, 197, 94, 0.15)",
        }
      case "favorite-removed":
        return {
          bg: "bg-gradient-to-b from-background/90 to-background/70",
          border: "border-red-400/30",
          glow: "shadow-red-500/20",
          accent: "bg-red-400/10",
          iconColor: "text-red-400",
          glowColor: "rgba(239, 68, 68, 0.15)",
        }
      case "success":
        return {
          bg: "bg-gradient-to-b from-background/90 to-background/70",
          border: "border-blue-400/30",
          glow: "shadow-blue-500/20",
          accent: "bg-blue-400/10",
          iconColor: "text-blue-400",
          glowColor: "rgba(59, 130, 246, 0.15)",
        }
      case "info":
        return {
          bg: "bg-gradient-to-b from-background/90 to-background/70",
          border: "border-purple-400/30",
          glow: "shadow-purple-500/20",
          accent: "bg-purple-400/10",
          iconColor: "text-purple-400",
          glowColor: "rgba(147, 51, 234, 0.15)",
        }
      case "error":
        return {
          bg: "bg-gradient-to-b from-background/90 to-background/70",
          border: "border-orange-400/30",
          glow: "shadow-orange-500/20",
          accent: "bg-orange-400/10",
          iconColor: "text-orange-400",
          glowColor: "rgba(249, 115, 22, 0.15)",
        }
      default:
        return {
          bg: "bg-gradient-to-b from-background/90 to-background/70",
          border: "border-gray-400/30",
          glow: "shadow-gray-500/20",
          accent: "bg-gray-400/10",
          iconColor: "text-gray-400",
          glowColor: "rgba(107, 114, 128, 0.15)",
        }
    }
  }

  const styles = getStyles()

  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        x: 400,
        scale: 0.8,
        rotateX: -15,
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
        rotateX: 0,
      }}
      exit={{
        opacity: 0,
        x: 400,
        scale: 0.8,
        rotateX: 15,
        transition: {
          duration: 0.4,
          ease: [0.4, 0, 0.2, 1],
          type: "spring",
          stiffness: 300,
          damping: 30,
        },
      }}
      whileHover={{
        scale: 1.03,
        x: -8,
        rotateY: -2,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
        mass: 0.8,
      }}
      className={`
        relative overflow-hidden rounded-xl backdrop-blur-lg border
        ${styles.bg} ${styles.border} text-foreground
        shadow-2xl ${styles.glow}
        w-full min-w-[320px]
        transform-gpu perspective-1000
      `}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <motion.div
        className="absolute -inset-1 rounded-2xl z-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at right, ${styles.glowColor} 0%, ${styles.glowColor.replace("0.15", "0.08")} 40%, transparent 70%)`,
        }}
        animate={{
          opacity: [0.4, 0.9, 0.4],
          scaleX: [0.9, 1.3, 0.9],
          scaleY: [0.8, 1.1, 0.8],
        }}
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute -inset-3 rounded-3xl z-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at right, ${styles.glowColor.replace("0.15", "0.06")} 0%, transparent 60%)`,
        }}
        animate={{
          opacity: [0.2, 0.6, 0.2],
          scaleX: [1, 1.6, 1],
          scaleY: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.8,
        }}
      />

      <div className="absolute inset-0 opacity-8">
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            ease: "linear",
          }}
          className="w-full h-full bg-gradient-to-tr from-white/15 via-transparent to-white/8"
          style={{
            backgroundSize: "300% 300%",
          }}
        />
      </div>

      {(toast.type === "favorite-added" || toast.type === "favorite-removed") && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                x: [280, Math.random() * -200 - 50],
                y: [20, Math.random() * 60 + 10],
                rotate: [0, 720],
              }}
              transition={{
                duration: 3,
                delay: i * 0.15,
                repeat: Number.POSITIVE_INFINITY,
                repeatDelay: 3,
                ease: "easeOut",
              }}
              className="absolute top-1/2 right-4"
            >
              <Sparkles className={`h-3 w-3 ${styles.iconColor}/70`} />
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative flex items-center gap-4 p-5 z-10">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotateY: toast.type.includes("favorite") ? [0, 360] : 0,
          }}
          transition={{
            duration: toast.type.includes("favorite") ? 1.5 : 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            type: "spring",
            stiffness: 100,
            damping: 10,
          }}
          className={`
            flex-shrink-0 p-3 rounded-xl ${styles.accent}
            ring-2 ring-white/10 backdrop-blur-sm
            relative overflow-hidden
          `}
          style={{ transformStyle: "preserve-3d" }}
        >
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{
              background: `radial-gradient(circle, ${styles.glowColor} 0%, transparent 70%)`,
            }}
            animate={{
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          <span className={`relative z-10 ${styles.iconColor}`}>{getIcon()}</span>
        </motion.div>

        <div className="flex-1 min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 20 }}
            className="text-sm font-semibold leading-relaxed text-foreground/95 pr-2"
          >
            {toast.message}
          </motion.p>
        </div>

        <motion.button
          whileHover={{
            scale: 1.1,
            rotate: 90,
          }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onRemove(toast.id)}
          className={`
            flex-shrink-0 p-2 rounded-xl ${styles.accent}
            hover:bg-white/20 transition-all duration-200
            ring-1 ring-white/10 hover:ring-white/30
            relative overflow-hidden
          `}
        >
          <motion.div
            className="absolute inset-0 rounded-xl"
            style={{
              background: `radial-gradient(circle, ${styles.glowColor} 0%, transparent 70%)`,
            }}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 0.5 }}
            transition={{ duration: 0.2 }}
          />
          <X className="h-4 w-4 relative z-10 text-foreground/70" />
        </motion.button>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-1.5 bg-black/20 overflow-hidden rounded-b-xl">
        <motion.div
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{
            duration: toast.duration ? toast.duration / 1000 : 3,
            ease: "linear",
          }}
          className="h-full origin-left relative rounded-full"
          style={{
            background: `linear-gradient(90deg, ${styles.glowColor.replace("0.15", "0.9")}, ${styles.glowColor.replace("0.15", "0.6")}, ${styles.glowColor.replace("0.15", "0.3")})`,
          }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${styles.glowColor.replace("0.15", "1")}, transparent)`,
              filter: "blur(1px)",
            }}
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}
