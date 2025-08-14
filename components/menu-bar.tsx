"use client"

import type * as React from "react"
import { motion } from "framer-motion"
import { Home, Search, Heart, User } from "lucide-react"
import { useTheme } from "next-themes"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import { useFavorites } from "@/contexts/favorites-context"

interface MenuItem {
  icon: React.ReactNode
  label: string
  href: string
  gradient: string
  iconColor: string
}

const menuItems: MenuItem[] = [
  {
    icon: <Home className="h-5 w-5" />,
    label: "Home",
    href: "/",
    gradient: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.06) 50%, rgba(29,78,216,0) 100%)",
    iconColor: "text-blue-500",
  },
  {
    icon: <Search className="h-5 w-5" />,
    label: "Search",
    href: "/search",
    gradient: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, rgba(234,88,12,0.06) 50%, rgba(194,65,12,0) 100%)",
    iconColor: "text-orange-500",
  },
  {
    icon: <Heart className="h-5 w-5" />,
    label: "Favorites",
    href: "/favorites",
    gradient: "radial-gradient(circle, rgba(239,68,68,0.15) 0%, rgba(220,38,38,0.06) 50%, rgba(185,28,28,0) 100%)",
    iconColor: "text-red-500",
  },
  {
    icon: <User className="h-5 w-5" />,
    label: "Profile",
    href: "/profile",
    gradient: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, rgba(22,163,74,0.06) 50%, rgba(21,128,61,0) 100%)",
    iconColor: "text-green-500",
  },
]

const itemVariants = {
  initial: { rotateX: 0, opacity: 1 },
  hover: { rotateX: -90, opacity: 0 },
}

const backVariants = {
  initial: { rotateX: 90, opacity: 0 },
  hover: { rotateX: 0, opacity: 1 },
}

const glowVariants = {
  initial: { opacity: 0, scale: 0.8 },
  hover: {
    opacity: 1,
    scale: 2,
    transition: {
      opacity: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
      scale: { duration: 0.5, type: "spring", stiffness: 300, damping: 25 },
    },
  },
}

const activeGlowVariants = {
  initial: { opacity: 0, scale: 0.8 },
  active: {
    opacity: 0.6,
    scale: 1.5,
    transition: {
      opacity: { duration: 0.3 },
      scale: { duration: 0.3 },
    },
  },
  hover: {
    opacity: 1,
    scale: 2,
    transition: {
      opacity: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
      scale: { duration: 0.5, type: "spring", stiffness: 300, damping: 25 },
    },
  },
}

const navGlowVariants = {
  initial: { opacity: 0 },
  hover: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0, 1],
    },
  },
}

const sharedTransition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  duration: 0.5,
}

export function MenuBar() {
  const { theme } = useTheme()
  const pathname = usePathname()
  const router = useRouter()
  const { favorites } = useFavorites()

  const isDarkTheme = theme === "dark"

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  const handleNavigation = (href: string, e: React.MouseEvent) => {
    if (href === "/" && pathname === "/") {
      e.preventDefault()
      return
    }
    // Let Next.js Link handle the navigation normally
  }

  const updatedMenuItems: MenuItem[] = [
    {
      icon: <Home className="h-5 w-5" />,
      label: "Home",
      href: "/",
      gradient: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(37,99,235,0.06) 50%, rgba(29,78,216,0) 100%)",
      iconColor: "text-blue-500",
    },
    {
      icon: <Search className="h-5 w-5" />,
      label: "Search",
      href: "/search",
      gradient: "radial-gradient(circle, rgba(249,115,22,0.15) 0%, rgba(234,88,12,0.06) 50%, rgba(194,65,12,0) 100%)",
      iconColor: "text-orange-500",
    },
    {
      icon: (
        <div className="relative">
          <Heart className="h-5 w-5" />
          {favorites.length > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold"
            >
              {favorites.length > 99 ? "99+" : favorites.length}
            </motion.div>
          )}
        </div>
      ),
      label: "Favorites",
      href: "/favorites",
      gradient: "radial-gradient(circle, rgba(239,68,68,0.15) 0%, rgba(220,38,38,0.06) 50%, rgba(185,28,28,0) 100%)",
      iconColor: "text-red-500",
    },
    {
      icon: <User className="h-5 w-5" />,
      label: "Profile",
      href: "/profile",
      gradient: "radial-gradient(circle, rgba(34,197,94,0.15) 0%, rgba(22,163,74,0.06) 50%, rgba(21,128,61,0) 100%)",
      iconColor: "text-green-500",
    },
  ]

  return (
    <motion.nav
      className="p-1.5 rounded-xl bg-gradient-to-b from-background/80 to-background/40 backdrop-blur-lg border border-border/40 shadow-md relative overflow-hidden"
      initial="initial"
      whileHover="hover"
    >
      <motion.div
        className={`absolute -inset-1 bg-gradient-radial from-transparent ${
          isDarkTheme
            ? "via-blue-400/20 via-30% via-purple-400/20 via-60% via-red-400/20 via-90%"
            : "via-blue-400/15 via-30% via-purple-400/15 via-60% via-red-400/15 via-90%"
        } to-transparent rounded-2xl z-0 pointer-events-none`}
        variants={navGlowVariants}
      />
      <ul className="flex items-center gap-1 relative z-10">
        {updatedMenuItems.map((item, index) => {
          const active = isActive(item.href)
          return (
            <motion.li key={item.label} className="relative">
              <motion.div
                className="block rounded-lg overflow-visible group relative"
                style={{ perspective: "600px" }}
                whileHover="hover"
                initial="initial"
                animate={active ? "active" : "initial"}
              >
                <motion.div
                  className="absolute inset-0 z-0 pointer-events-none"
                  variants={activeGlowVariants}
                  style={{
                    background: item.gradient,
                    opacity: 0,
                    borderRadius: "12px",
                  }}
                />
                <motion.div
                  className="block rounded-lg"
                  variants={itemVariants}
                  transition={sharedTransition}
                  style={{ transformStyle: "preserve-3d", transformOrigin: "center bottom" }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavigation(item.href, e)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 relative z-10 bg-transparent transition-colors rounded-lg ${
                      active
                        ? `text-foreground ${item.iconColor.replace("text-", "text-")}`
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`transition-colors duration-300 ${
                        active ? item.iconColor : `group-hover:${item.iconColor} text-foreground`
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                </motion.div>
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  variants={backVariants}
                  transition={sharedTransition}
                  style={{ transformStyle: "preserve-3d", transformOrigin: "center top", rotateX: 90 }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavigation(item.href, e)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 bg-transparent transition-colors rounded-lg ${
                      active
                        ? `text-foreground ${item.iconColor.replace("text-", "text-")}`
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`transition-colors duration-300 ${
                        active ? item.iconColor : `group-hover:${item.iconColor} text-foreground`
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.li>
          )
        })}
      </ul>
    </motion.nav>
  )
}
