"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { GraduationCap, Award, BookOpen } from "lucide-react"

const education = [
  {
    degree: "Doctor of Philosophy (Ph.D.)",
    year: "2002",
    institution: "Gurukul Kangri University, Haridwar",
    specialization:
      "Organizational Culture in relation to Managerial Effectiveness, Work Motivation and Leadership Behavior",
    icon: Award,
    color: "text-yellow-400",
  },
  {
    degree: "Master of Science - Information Technology (M.Sc.-IT)",
    year: "2002-2004",
    institution: "Allahabad Agriculture Institute-Deemed University",
    icon: BookOpen,
    color: "text-blue-400",
  },
  {
    degree: "Master of Business Administration (M.B.A.)",
    year: "1997-99",
    institution: "Gurukul Kangri University, Haridwar",
    specialization: "Major: HRM, Minor: Marketing",
    icon: GraduationCap,
    color: "text-green-400",
  },
  {
    degree: "Bachelor of Science - Bio-chemistry (B.Sc.-Bio-chem)",
    year: "1994-97",
    institution: "Kurukshetra University, Kurukshetra",
    icon: BookOpen,
    color: "text-purple-400",
  },
]

export function EducationSection() {
  return (
    <section id="education" className="py-20 px-8 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Education Qualifications</h2>
          <div className="h-1 w-16 bg-primary rounded"></div>
        </motion.div>

        <div className="grid gap-6">
          {education.map((edu, index) => {
            const IconComponent = edu.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 hover:bg-accent/50 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-secondary ${edu.color}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                        <h3 className="text-xl font-semibold text-primary">{edu.degree}</h3>
                        <span className="text-sm text-muted-foreground font-mono mt-1 lg:mt-0">{edu.year}</span>
                      </div>
                      <p className="text-lg font-medium text-foreground mb-2">{edu.institution}</p>
                      {edu.specialization && (
                        <p className="text-muted-foreground leading-relaxed">{edu.specialization}</p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
