"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useTheme } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

interface KivotecLogoProps {
  showText?: boolean
  size?: "sm" | "md" | "lg"
  className?: string
  animate?: boolean
}

export function KivotecLogo({ showText = true, size = "md", className, animate = false }: KivotecLogoProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(!animate)

  useEffect(() => {
    setMounted(true)
    if (animate) {
      const timer = setTimeout(() => setIsVisible(true), 100)
      return () => clearTimeout(timer)
    }
  }, [animate])

  const sizeClasses = {
    sm: "h-10 w-10",
    md: "h-14 w-14",
    lg: "h-16 w-16",
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  }

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <div className={cn(sizeClasses[size], "bg-muted rounded-lg animate-pulse")} />
        {showText && <div className="w-24 h-6 bg-muted rounded animate-pulse" />}
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex items-center gap-3 transition-all duration-700",
        animate && !isVisible && "opacity-0 translate-y-2",
        animate && isVisible && "opacity-100 translate-y-0",
        className,
      )}
    >
      <div
        className={cn("relative transition-transform duration-300 hover:scale-105 flex-shrink-0", sizeClasses[size])}
      >
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo%20%282%29-FsdXbPwX5edKPkwcLvYk0tsd1pseT0.png"
          alt="KIVOTEC"
          width={64}
          height={64}
          className={cn("object-contain leading-7 tracking-normal mx-2.5 w-4/5 h-4/5 my-[5px]", resolvedTheme === "dark" && "brightness-110")}
          priority
        />
      </div>

      {/* Logo Text - separate from symbol */}
      {showText && (
        <span className={cn("font-bold tracking-tight", textSizes[size])}>
          <span className="bg-gradient-to-r from-[#4FD1C5] via-[#7C3AED] to-[#0B1220] dark:to-[#E5E7EB] bg-clip-text text-transparent">
            K
          </span>
          <span className="text-foreground leading-5 tracking-normal">IVOTEC</span>
        </span>
      )}
    </div>
  )
}

export function KivotecSymbol({ className, opacity = 0.05 }: { className?: string; opacity?: number }) {
  return (
    <div className={cn("pointer-events-none select-none", className)} style={{ opacity }}>
      <Image
        src="/images/kivotec-logo-symbol.png"
        alt=""
        width={400}
        height={400}
        className="object-contain w-full h-full"
        aria-hidden="true"
        loading="eager"
      />
    </div>
  )
}
