"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Mail, Phone, MapPin, Download, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-8 py-20 pt-32 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-chart-1/20 to-chart-2/20 rounded-full blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-chart-3/20 to-chart-4/20 rounded-full blur-xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/3 w-20 h-20 bg-gradient-to-br from-chart-5/20 to-chart-1/20 rounded-full blur-xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 4,
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <motion.div
            className="relative w-56 h-56 mx-auto mb-8"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-800 via-violet-700 to-purple-900 rounded-full p-1">
              <div className="w-full h-full bg-gradient-to-br from-background to-background/80 rounded-full p-2">
                <Image
                  src="/images/seema-profile.jpeg"
                  alt="Dr. Seema Bhattacharya"
                  width={224}
                  height={224}
                  className="w-full h-full object-cover rounded-full border-4 border-purple-600/50 shadow-2xl shadow-purple-500/30"
                  priority
                />
              </div>
            </div>
            <motion.div
              className="absolute -top-2 -right-2"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="h-6 w-6 text-purple-400" />
            </motion.div>
            <motion.div
              className="absolute -bottom-2 -left-2"
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <Star className="h-5 w-5 text-violet-400" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-6"
          >
            <h1 className="text-6xl lg:text-8xl font-bold text-balance gradient-text">Dr. Seema Bhattacharya</h1>
            <motion.p
              className="text-3xl font-semibold bg-gradient-to-r from-chart-1 to-chart-2 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              Business Administration Faculty & Research Scholar
            </motion.p>
          </motion.div>

          <motion.p
            className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto mt-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            PhD in Organizational Culture with expertise in Human Resource Management, Business Administration, and
            Information Technology. Passionate about developing future business leaders through innovative teaching
            methodologies and cutting-edge research.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-6 mt-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
          >
            <motion.div
              className="flex items-center space-x-3 bg-gradient-to-r from-purple-900/30 to-violet-800/30 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-500/30"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <MapPin className="h-5 w-5 text-purple-400" />
              <span className="text-foreground font-medium">Edinburgh, UK</span>
            </motion.div>
            <motion.div
              className="flex items-center space-x-3 bg-gradient-to-r from-violet-900/30 to-purple-800/30 backdrop-blur-sm px-6 py-3 rounded-full border border-violet-500/30"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Phone className="h-5 w-5 text-violet-400" />
              <span className="text-foreground font-medium">+44 7551 952568</span>
            </motion.div>
            <motion.div
              className="flex items-center space-x-3 bg-gradient-to-r from-purple-800/30 to-violet-900/30 backdrop-blur-sm px-6 py-3 rounded-full border border-purple-400/30"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Mail className="h-5 w-5 text-purple-300" />
              <span className="text-foreground font-medium">seemadiva@gmail.com</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-6 mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1 }}
          >
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white bg-transparent px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                asChild
              >
                <a href="/seema-cv.pdf" download="Dr_Seema_Bhattacharya_CV.pdf" target="_blank">
                  <Download className="h-6 w-6 mr-3" />
                  Download CV
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
