"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Moon, Sun, Download, Sparkles, Home, User, Briefcase, Phone, Eye, Users, Clock } from "lucide-react"
import ColorSwitcher from "./color-switcher"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [viewerCount, setViewerCount] = useState(0)
  const [isOnline, setIsOnline] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    setMounted(true)
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      setIsDark(true)
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)

    // Update current time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Phnom_Penh",
        }),
      )
    }, 1000)

    const initialViewers = Math.floor(Math.random() * 50) + 10
    setViewerCount(initialViewers)
    setIsOnline(true)

    const viewerInterval = setInterval(() => {
      setViewerCount((prev) => {
        const change = Math.random() > 0.5 ? 1 : -1
        const newCount = prev + change
        return Math.max(5, Math.min(80, newCount))
      })
    }, 5000)

    const onlineInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setIsOnline((prev) => !prev)
      }
    }, 10000)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearInterval(timeInterval)
      clearInterval(viewerInterval)
      clearInterval(onlineInterval)
    }
  }, [])

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark")
      localStorage.theme = "light"
    } else {
      document.documentElement.classList.add("dark")
      localStorage.theme = "dark"
    }
    setIsDark(!isDark)
  }

  const handleDownloadCV = () => {
    setDownloading(true)
    
    // Use Google Drive direct download link
    const fileId = "1eildZi_7pBH4PVKScznJvG-bfApyeKFA"
    const directDownloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`
    
    const link = document.createElement('a')
    link.href = directDownloadUrl
    link.setAttribute('download', 'Ret_Naphut_CV.pdf')
    link.setAttribute('target', '_blank')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    setTimeout(() => {
      setDownloading(false)
    }, 2000)
  }

  const navLinks = [
    { href: "#home", label: "Home", icon: Home },
    { href: "#about", label: "About", icon: User },
    { href: "#portfolio", label: "Portfolio", icon: Briefcase },
    { href: "#contact", label: "Contact", icon: Phone },
  ]

  if (!mounted) return null

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-background/95 backdrop-blur-xl border-b border-border/50 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Always visible */}
          <Link href="#home" className="flex items-center gap-2 text-xl font-bold group animate-fade-in relative z-50">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>
            <span className="text-primary group-hover:scale-105 transition-transform duration-300">Naphut</span>

            {/* Live Badge */}
            <div className="absolute -top-1 -right-1 flex items-center gap-1">
              <div className={`w-1.5 h-1.5 rounded-full animate-ping ${isOnline ? "bg-green-500" : "bg-gray-500"}`} />
              <div className={`w-1.5 h-1.5 rounded-full ${isOnline ? "bg-green-500" : "bg-gray-500"}`} />
            </div>
          </Link>

          {/* Desktop Navigation - Show on medium screens and up */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6 animate-slide-down">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-2 text-foreground hover:text-primary transition-all duration-300 text-sm font-medium group relative"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  <span className="group-hover:translate-x-0.5 transition-transform duration-300 hidden sm:inline">
                    {link.label}
                  </span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              )
            })}
          </div>

          {/* Desktop Controls - Show on medium screens and up */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 animate-slide-down">
            {/* Current Time - Show on large screens */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-secondary/50 rounded-full border border-border">
              <Clock className="w-3 h-3 text-blue-500" />
              <span className="text-xs font-medium text-foreground/70 whitespace-nowrap">{currentTime}</span>
            </div>

            {/* Online Users - Show on large screens */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-secondary/50 rounded-full border border-border">
              <Users className="w-3 h-3 text-green-500 animate-pulse" />
              <span className="text-xs font-medium text-foreground/70 whitespace-nowrap">{viewerCount} online</span>
            </div>

            {/* Download CV Button */}
            <button
              onClick={handleDownloadCV}
              disabled={downloading}
              className="flex items-center gap-2 px-3 py-2 lg:px-4 lg:py-2 bg-primary text-white rounded-lg hover:bg-primary/90 hover:scale-105 hover:shadow-lg transition-all duration-300 text-sm font-medium group disabled:opacity-50 whitespace-nowrap"
            >
              {downloading ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 lg:h-4 lg:w-4 border-b-2 border-white"></div>
                  <span className="hidden sm:inline">Downloading...</span>
                </>
              ) : (
                <>
                  <Download size={16} className="group-hover:animate-bounce" />
                  <span className="hidden sm:inline">Download CV</span>
                </>
              )}
            </button>

            {/* Color Switcher */}
            <div className="relative">
              <div className="flex items-center gap-1 p-2 hover:bg-secondary rounded-lg transition-all duration-300 group cursor-pointer">
                <ColorSwitcher />
              </div>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-secondary rounded-lg hover:scale-110 transition-all duration-300 group"
            >
              {isDark ? (
                <Sun size={20} className="text-amber-400 group-hover:rotate-180 transition-transform duration-500" />
              ) : (
                <Moon size={20} className="text-blue-600 group-hover:rotate-180 transition-transform duration-500" />
              )}
            </button>
          </div>

          {/* Mobile Controls - Show on small screens only */}
          <div className="flex md:hidden items-center gap-1 sm:gap-2">
            {/* Mobile Time - Compact */}
            <div className="hidden xs:flex items-center gap-1 px-2 py-1 bg-secondary/50 rounded-full border border-border">
              <Clock className="w-3 h-3 text-blue-500" />
              <span className="text-xs font-medium text-foreground/70 whitespace-nowrap">
                {currentTime.split(':')[0]}:{currentTime.split(':')[1]}
              </span>
            </div>

            {/* Mobile Viewer Count */}
            <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 rounded-full border border-primary/20">
              <Eye className="w-3 h-3 text-primary" />
              <span className="text-xs font-medium text-primary whitespace-nowrap">{viewerCount}</span>
            </div>

            {/* Color Switcher */}
            <div className="relative">
              <div className="p-2 hover:bg-secondary rounded-lg transition-all duration-300 cursor-pointer">
                <ColorSwitcher />
              </div>
            </div>

            {/* Theme Toggle */}
            <button onClick={toggleTheme} className="p-2 hover:bg-secondary rounded-lg transition-all duration-300">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-secondary rounded-lg transition-all duration-300 relative z-50"
            >
              {isOpen ? <X size={24} className="animate-spin-in" /> : <Menu size={24} className="animate-pulse" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border shadow-lg animate-slide-down">
            <div className="px-4 pb-4 pt-2">
              {/* Mobile Status Bar */}
              <div className="flex items-center justify-between px-4 py-3 mb-3 bg-secondary/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isOnline ? "bg-green-500 animate-pulse" : "bg-gray-500"}`} />
                  <span className="text-sm font-medium text-foreground/70">{isOnline ? "Live now" : "Offline"}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground/60">
                  <Clock className="w-4 h-4" />
                  <span>{currentTime}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-foreground/60">
                  <Users className="w-4 h-4" />
                  <span>{viewerCount}</span>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                {navLinks.map((link, index) => {
                  const Icon = link.icon
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className="flex items-center gap-4 px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-all duration-300 text-base font-medium animate-fade-in border border-transparent hover:border-border"
                      style={{ animationDelay: `${index * 100}ms` }}
                      onClick={() => setIsOpen(false)}
                    >
                      <Icon className="w-5 h-5 text-primary" />
                      <span className="flex-1">{link.label}</span>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">→</div>
                    </a>
                  )
                })}
                
                {/* Download CV Button for Mobile */}
                <button
                  onClick={() => {
                    handleDownloadCV()
                    setIsOpen(false)
                  }}
                  disabled={downloading}
                  className="w-full flex items-center gap-4 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 hover:scale-105 transition-all duration-300 text-base font-medium animate-fade-in disabled:opacity-50 border border-primary/30"
                  style={{ animationDelay: "400ms" }}
                >
                  {downloading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span className="flex-1">Downloading CV...</span>
                    </>
                  ) : (
                    <>
                      <Download size={20} />
                      <span className="flex-1">Download CV</span>
                      <div className="animate-bounce">📄</div>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spinIn {
          from { transform: rotate(-90deg); opacity: 0; }
          to { transform: rotate(0deg); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        .animate-slide-down {
          animation: slideDown 0.6s ease-out forwards;
        }
        .animate-spin-in {
          animation: spinIn 0.4s ease-out forwards;
        }
        
        /* Custom breakpoints for extra small screens */
        @media (min-width: 475px) {
          .xs\\:flex {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  )
}