"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

const experiences = [
  {
    period: "July 2016 – 2025",
    role: "Faculty",
    institution: "Vidyasagar University",
    department: "Business Administration Department",
    description: "Lectures to BBA, MBA level students on different subjects of Business Management.",
    current: true,
  },
  {
    period: "Jan 2018 – March 2018",
    role: "Faculty",
    institution: "DAV Model School - IIT Kharagpur Campus",
    description: "Lectures to school students (Equivalent to S4, S5) on Business Management.",
  },
  {
    period: "Oct 2008 – April 2011",
    role: "Visiting Faculty",
    institution: "GOA University",
    location: "Goa",
    description: "Lectures to B.com, M-com students on different subjects of Business Management.",
  },
  {
    period: "Oct 2008",
    role: "Resource Person",
    institution: "GOA University",
    location: "Goa",
    description:
      "Resource person for the UGC- Refresher course at Department of Commerce, delivered lectures on 'Current Trends in Human Resource Management'.",
  },
  {
    period: "Aug 2007 – April 2008",
    role: "Lecturer",
    institution: "WLC- GOA (Weign & Leigh College)",
    location: "Goa",
    description: "Lectures to BBA and MBA Classes on different subjects of Business Management.",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Teaching Experience</h2>
          <div className="h-1 w-16 bg-primary rounded"></div>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 hover:bg-accent/50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-primary">{exp.role}</h3>
                      {exp.current && (
                        <span className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">Current</span>
                      )}
                    </div>
                    <p className="text-lg font-medium text-foreground">{exp.institution}</p>
                    {exp.department && <p className="text-sm text-muted-foreground">{exp.department}</p>}
                    {exp.location && <p className="text-sm text-muted-foreground">{exp.location}</p>}
                  </div>
                  <div className="text-sm text-muted-foreground font-mono mt-2 lg:mt-0">{exp.period}</div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
