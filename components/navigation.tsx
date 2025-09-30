"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Home, BookOpen, Mail } from "lucide-react"

const navItems = [
  { name: "About", href: "#about", icon: Home, color: "chart-1" },
  { name: "Information", href: "#information", icon: BookOpen, color: "chart-2" },
  { name: "Contact Me", href: "#contact", icon: Mail, color: "chart-3" },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState("about")
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const scrollToSection = (href: string, sectionName: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      setActiveSection(sectionName.toLowerCase().replace(" ", ""))
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "information", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b border-primary/20">
      <div className="colorful-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-center items-center space-x-8">
            {navItems.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.button
                  key={item.name}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href, item.name)
                  }}
                  onMouseEnter={() => setHoveredItem(item.name.toLowerCase().replace(" ", ""))}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`group relative flex items-center space-x-2 text-lg font-medium transition-all duration-300 px-6 py-3 rounded-full cursor-pointer ${
                    activeSection === item.name.toLowerCase().replace(" ", "")
                      ? "text-white bg-gradient-to-r from-chart-1 to-chart-2 shadow-lg"
                      : "text-muted-foreground hover:text-white hover:bg-accent/50"
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon
                    className={`h-5 w-5 transition-colors duration-300 ${
                      activeSection === item.name.toLowerCase().replace(" ", "")
                        ? "text-white"
                        : "text-muted-foreground group-hover:text-white"
                    }`}
                  />
                  <span className="hidden sm:inline-block whitespace-nowrap">{item.name}</span>
                  
                  {/* Individual hover indicator for each tab */}
                  {hoveredItem === item.name.toLowerCase().replace(" ", "") && (
                    <motion.div
                      className="absolute -bottom-3 left-1/2 w-2 h-2 bg-white rounded-full"
                      initial={{ opacity: 0, scale: 0, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0, y: -10 }}
                      transition={{ 
                        type: "spring", 
                        stiffness: 400, 
                        damping: 25,
                        duration: 0.2 
                      }}
                      style={{ transform: "translateX(-50%)" }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </header>
  )
}
