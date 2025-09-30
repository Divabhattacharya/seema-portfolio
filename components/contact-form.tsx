"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Send, User, MessageSquare } from "lucide-react"
import { useState } from "react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const subject = `Portfolio Contact from ${formData.firstName} ${formData.lastName}`
    const body = `Name: ${formData.firstName} ${formData.lastName}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`
    
    // Try multiple email methods for better compatibility
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=seemadiva@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/%0D%0A/g, '\n'))}`
    const mailtoLink = `mailto:seemadiva@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/%0D%0A/g, '\n'))}`
    
    // Try to open Gmail first, then fallback to mailto
    try {
      // Open Gmail compose in a new tab
      const newWindow = window.open(gmailLink, '_blank')
      
      // If popup was blocked, try mailto as fallback
      if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
        window.location.href = mailtoLink
      }
    } catch (error) {
      // Final fallback to mailto
      window.location.href = mailtoLink
    }
    
    // Show success message and reset form
    setTimeout(() => {
      setShowSuccess(true)
      setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' })
      setIsSubmitting(false)
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false)
      }, 5000)
    }, 1500)
  }

  return (
    <section id="contact" className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold text-center mb-16 gradient-text">Contact Me</h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="colorful-card hover:shadow-2xl transition-all duration-500 border-l-4 border-l-chart-4">
                <CardHeader>
                  <CardTitle className="text-3xl text-chart-4 mb-6 flex items-center gap-3">
                    <Mail className="h-8 w-8" />
                    Get In Touch
                  </CardTitle>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    I'm always open to discussing new opportunities, academic collaborations, or just having a conversation about business administration and research.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <motion.div 
                    className="flex items-center space-x-4 p-4 rounded-lg bg-chart-4/10 border border-chart-4/20"
                    whileHover={{ scale: 1.02, x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="p-3 rounded-full bg-chart-4/20 border border-chart-4/30">
                      <Mail className="h-6 w-6 text-chart-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg text-white">Email</p>
                      <a href="mailto:seemadiva@gmail.com" className="text-chart-4 hover:text-chart-4/80 transition-colors">
                        seemadiva@gmail.com
                      </a>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-4 p-4 rounded-lg bg-chart-4/10 border border-chart-4/20"
                    whileHover={{ scale: 1.02, x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="p-3 rounded-full bg-chart-4/20 border border-chart-4/30">
                      <Phone className="h-6 w-6 text-chart-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg text-white">Phone</p>
                      <a href="tel:+447551952568" className="text-chart-4 hover:text-chart-4/80 transition-colors">
                        +44 7551 952568
                      </a>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-4 p-4 rounded-lg bg-chart-4/10 border border-chart-4/20"
                    whileHover={{ scale: 1.02, x: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="p-3 rounded-full bg-chart-4/20 border border-chart-4/30">
                      <MapPin className="h-6 w-6 text-chart-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg text-white">Address</p>
                      <p className="text-muted-foreground">
                        104/4 Causewayside EH9 1PU<br />
                        Edinburgh, UK
                      </p>
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className="colorful-card hover:shadow-2xl transition-all duration-500 border-l-4 border-l-chart-5">
                <CardHeader>
                  <CardTitle className="text-3xl text-chart-5 mb-2 flex items-center gap-3">
                    <MessageSquare className="h-8 w-8" />
                    Send Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-white font-medium text-base flex items-center gap-2 mb-2">
                          <User className="h-4 w-4" />
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="John"
                          required
                          className="h-12 bg-background/50 border-chart-5/30 text-white placeholder:text-muted-foreground focus:border-chart-5 focus:ring-chart-5"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-white font-medium text-base flex items-center gap-2 mb-2">
                          <User className="h-4 w-4" />
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Smith"
                          required
                          className="h-12 bg-background/50 border-chart-5/30 text-white placeholder:text-muted-foreground focus:border-chart-5 focus:ring-chart-5"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-white font-medium text-base flex items-center gap-2 mb-2">
                        <Mail className="h-4 w-4" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@email.com"
                        required
                        className="h-12 bg-background/50 border-chart-5/30 text-white placeholder:text-muted-foreground focus:border-chart-5 focus:ring-chart-5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-white font-medium text-base flex items-center gap-2 mb-2">
                        <Phone className="h-4 w-4" />
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(732) 555-0123"
                        className="h-12 bg-background/50 border-chart-5/30 text-white placeholder:text-muted-foreground focus:border-chart-5 focus:ring-chart-5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-white font-medium text-base flex items-center gap-2 mb-2">
                        <MessageSquare className="h-4 w-4" />
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell me about your project, collaboration ideas, or any questions you might have..."
                        required
                        className="bg-background/50 border-chart-5/30 text-white placeholder:text-muted-foreground focus:border-chart-5 focus:ring-chart-5 resize-none"
                      />
                    </div>

                    <motion.div
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    >
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-14 text-xl font-semibold bg-gradient-to-r from-chart-5 to-chart-4 hover:from-chart-5/80 hover:to-chart-4/80 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="h-6 w-6 mr-3 border-2 border-white border-t-transparent rounded-full"
                          />
                        ) : (
                          <Send className="h-6 w-6 mr-3" />
                        )}
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </Button>
                    </motion.div>
                    
                    {/* Success Message */}
                    {showSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.9 }}
                        className="mt-6 p-4 bg-green-600/20 border border-green-500/30 rounded-lg text-center"
                      >
                        <div className="flex items-center justify-center gap-2 text-green-400">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="font-medium">Email Client Opened!</span>
                        </div>
                        <p className="text-sm text-green-300 mt-2">
                          Please send the pre-filled email to complete your message.
                        </p>
                        <p className="text-xs text-green-300/70 mt-2">
                          Email not working? Contact directly: 
                          <a href="mailto:seemadiva@gmail.com" className="text-green-400 hover:text-green-300 underline ml-1">
                            seemadiva@gmail.com
                          </a>
                        </p>
                      </motion.div>
                    )}
                    
                    <div className="mt-6 text-center">
                      <p className="text-sm text-muted-foreground">
                        Having trouble with the form? 
                        <button 
                          type="button"
                          onClick={() => {
                            const subject = 'Portfolio Inquiry'
                            const body = 'Hello Dr. Seema,\n\nI am reaching out regarding your portfolio.\n\nBest regards,'
                            const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=seemadiva@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
                            const mailtoLink = `mailto:seemadiva@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
                            
                            try {
                              const newWindow = window.open(gmailLink, '_blank')
                              if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
                                window.location.href = mailtoLink
                              }
                            } catch (error) {
                              window.location.href = mailtoLink
                            }
                          }}
                          className="text-chart-5 hover:text-chart-4 underline ml-1 transition-colors cursor-pointer bg-transparent border-none p-0 font-inherit"
                        >
                          Email me directly
                        </button>
                      </p>
                      <p className="text-xs text-muted-foreground/70 mt-2">
                        Or copy email: 
                        <button 
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText('seemadiva@gmail.com').then(() => {
                              alert('Email address copied to clipboard!')
                            }).catch(() => {
                              // Fallback for older browsers
                              const textArea = document.createElement('textarea')
                              textArea.value = 'seemadiva@gmail.com'
                              document.body.appendChild(textArea)
                              textArea.select()
                              document.execCommand('copy')
                              document.body.removeChild(textArea)
                              alert('Email address copied to clipboard!')
                            })
                          }}
                          className="text-chart-4 hover:text-chart-3 underline cursor-pointer bg-transparent border-none p-0 font-inherit text-xs"
                        >
                          seemadiva@gmail.com
                        </button>
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
