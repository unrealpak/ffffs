"use client"

import { MenuBar } from "@/components/menu-bar"
import { ThemeToggle } from "@/components/theme-toggle"

interface PageHeaderProps {
  title?: string
  showMenuInHeader?: boolean
}

export function PageHeader({ title = "CineDiscover", showMenuInHeader = true }: PageHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          {showMenuInHeader && (
            <div className="hidden sm:block absolute left-1/2 transform -translate-x-1/2">
              <MenuBar />
            </div>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
