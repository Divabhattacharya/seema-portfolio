"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, User, Heart, FileText } from "lucide-react"

const personalDetails = [
  { label: "Date of Birth", value: "19-Nov-1975", icon: User },
  { label: "Marital Status", value: "Married", icon: Heart },
  { label: "Spouse", value: "Prof. Sujoy Bhattacharya, Associate Professor Edinburgh Napier University", icon: User },
  { label: "Visa Status", value: "Dependent Visa with right to work", icon: FileText },
  { label: "NI Number", value: "RY159377B", icon: FileText },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-8 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
          <div className="h-1 w-16 bg-primary rounded mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Available for academic collaborations, research opportunities, and consulting in Business Administration and
            Human Resource Management.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:seemadiva@gmail.com" className="text-primary hover:underline">
                      seemadiva@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Mobile</p>
                    <a href="tel:+447551952568" className="text-primary hover:underline">
                      +44 7551 952568
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-muted-foreground">
                      104/4 Causewayside EH9 1PU
                      <br />
                      Edinburgh, UK
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button className="w-full" asChild>
                  <a href="mailto:seemadiva@gmail.com">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </a>
                </Button>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-6">Personal Details</h3>
              <div className="space-y-4">
                {personalDetails.map((detail, index) => {
                  const IconComponent = detail.icon
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="p-2 rounded-lg bg-secondary">
                        <IconComponent className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{detail.label}</p>
                        <p className="text-muted-foreground text-sm">{detail.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  More documents and information will be furnished on demand.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
