"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Briefcase, GraduationCap, BookOpen, Mail, Award, Calendar, MapPin, Phone, User, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const tabs = [
  { id: "experience", label: "Experience", icon: Briefcase, color: "from-pink-500 to-purple-600" },
  { id: "education", label: "Education", icon: GraduationCap, color: "from-purple-500 to-indigo-600" },
  { id: "research", label: "Research", icon: BookOpen, color: "from-indigo-500 to-pink-600" },
  { id: "skills", label: "Skills", icon: Award, color: "from-violet-500 to-purple-600" },
  { id: "personal", label: "Personal", icon: User, color: "from-purple-600 to-pink-500" },
]

export function TabbedContent() {
  const [activeTab, setActiveTab] = useState("experience")

  const tabVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -30,
      scale: 0.95,
      transition: { duration: 0.3 },
    },
  }

  return (
    <section id="information" className="py-20 px-8">
      <div className="max-w-6xl mx-auto main-container p-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab, index) => {
            const Icon = tab.icon
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button px-8 py-4 rounded-full font-semibold transition-all duration-500 relative ${
                  activeTab === tab.id
                    ? `bg-gradient-to-r ${tab.color} text-white shadow-2xl active`
                    : "colorful-card text-foreground hover:text-white"
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Icon className="h-5 w-5 inline mr-3" />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    layoutId="activeTab"
                    style={{
                      background: `linear-gradient(135deg, rgba(139, 69, 199, 0.3), rgba(88, 28, 135, 0.3))`,
                    }}
                  />
                )}
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} variants={tabVariants} initial="hidden" animate="visible" exit="exit">
            {activeTab === "experience" && <ExperienceContent />}
            {activeTab === "education" && <EducationContent />}
            {activeTab === "research" && <ResearchContent />}
            {activeTab === "skills" && <SkillsContent />}
            {activeTab === "personal" && <PersonalContent />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

function ExperienceContent() {
  const experiences = [
    {
      title: "Faculty",
      organization: "Vidyasagar University",
      department: "Business Administration Department",
      period: "July 2016 – 2025",
      location: "India",
      description: "Lectures to BBA, MBA level students on different subjects of Business Management.",
      type: "Full-time",
    },
    {
      title: "Faculty",
      organization: "DAV Model School - IIT Kharagpur Campus",
      period: "Jan 2018 – March 2018",
      location: "India",
      description: "Lectures to school students (Equivalent to S4, S5) on Business Management.",
      type: "Contract",
    },
    {
      title: "Visiting Faculty",
      organization: "GOA University",
      period: "Oct 2008 – April 2011",
      location: "Goa, India",
      description: "Lectures to B.com, M-com students on different subjects of Business Management.",
      type: "Visiting",
    },
    {
      title: "Resource Person",
      organization: "GOA University",
      period: "Oct 2008",
      location: "Goa, India",
      description:
        "Resource person for the UGC- Refresher course at Department of Commerce, delivered lectures on 'Current Trends in Human Resource Management'.",
      type: "Consultant",
    },
    {
      title: "Executive Officer",
      organization: "VCP- Cancer Research Foundation",
      period: "Aug 1999 – Aug 2000",
      location: "Dehradun, India",
      description:
        "Handling administrative and public relation work. Associated with Government of India Projects and conducted various workshops and seminars.",
      type: "Full-time",
    },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Professional Experience</h2>
      <div className="grid gap-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="floating-card"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
          >
            <Card className="colorful-card hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border-l-4 border-l-chart-1 overflow-hidden">
              <CardHeader className="relative">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl text-white mb-2 font-bold">{exp.title}</CardTitle>
                    <p className="text-xl font-semibold text-white">{exp.organization}</p>
                    {exp.department && <p className="text-sm text-muted-foreground mt-1">{exp.department}</p>}
                  </div>
                  <Badge variant="secondary" className="bg-chart-1/90 text-white border border-chart-1 px-4 py-2 text-lg font-bold shadow-md hover:bg-chart-1">
                    {exp.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground mt-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-chart-1" />
                    {exp.period}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-chart-1" />
                    {exp.location}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-base">{exp.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function EducationContent() {
  const education = [
    {
      degree: "Doctor of Philosophy (Ph.D.)",
      field: "Organizational Culture in relation to Managerial Effectiveness, Work Motivation and Leadership Behavior",
      institution: "Gurukul Kangri University, Haridwar",
      year: "2002",
      type: "Doctorate",
    },
    {
      degree: "Master of Science - Information Technology (M.Sc.-IT)",
      institution: "Allahabad Agriculture Institute-Deemed University",
      year: "2002-2004",
      type: "Masters",
    },
    {
      degree: "Master of Business Administration (M.B.A.)",
      field: "Major: HRM, Minor: Marketing",
      institution: "Gurukul Kangri University, Haridwar",
      year: "1997-99",
      type: "Masters",
    },
    {
      degree: "Bachelor of Science - Bio-chemistry (B.Sc.-Bio-chem)",
      institution: "Kurukshetra University, Kurukshetra",
      year: "1994-97",
      type: "Bachelor",
    },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Educational Qualifications</h2>
      <div className="grid gap-8">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            className="floating-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
          >
            <Card className="colorful-card hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border-l-4 border-l-chart-2">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-white mb-2 font-bold">{edu.degree}</CardTitle>
                    {edu.field && <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{edu.field}</p>}
                    <p className="text-xl font-semibold text-white mt-3">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="bg-chart-2/90 text-white border border-chart-2 px-4 py-2 text-lg font-bold shadow-md hover:bg-chart-2 mb-2">
                      {edu.type}
                    </Badge>
                    <p className="text-sm text-muted-foreground">{edu.year}</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ResearchContent() {
  const publications = [
    {
      title: "Case analysis of 'Tata Steel'",
      authors: "Bhattacharya S and Bhattacharya S",
      journal: "Vikalpa, Journal of IIM Ahmedabad",
      date: "May 2010",
      type: "Case Study",
    },
    {
      title: "E-commerce and Insurance Industry: The flourishing of a Symbiotic Relationship",
      conference: "Fourth national conference at Prestige Institute of Management and Research, Indore",
      date: "January 30-31, 2002",
      type: "Conference Paper",
    },
    {
      title: "Organizational problem in Management",
      conference:
        "First international conference on Vedic values & Corp. Excellence organized by Gurukul Kangri University and Shantikunj, Hardwar",
      date: "February 22-24, 2002",
      type: "Conference Paper",
    },
    {
      title: "Strategic Challenges of HR in New Millennium",
      conference:
        "International conference at Department of Management studies Technological institute of Textile & Science, Bhiwani",
      date: "March 9, 2002",
      type: "Conference Paper",
    },
    {
      title: "Ayurvedic preparation in the treatment of Nutritional Anaemia",
      authors: "along with Prakash B & Singh S",
      journal: "Indian J. Hemat & Blood Transf. 2000; Vol. 18: No. 4; 79-83",
      date: "2000",
      type: "Research Article",
    },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Research & Publications</h2>
      <div className="grid gap-8">
        {publications.map((pub, index) => (
          <motion.div
            key={index}
            className="floating-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
          >
            <Card className="colorful-card hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border-l-4 border-l-chart-3">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-white leading-tight mb-2 font-bold">{pub.title}</CardTitle>
                    {pub.authors && <p className="text-sm text-muted-foreground mt-1">Authors: {pub.authors}</p>}
                    {pub.journal && <p className="text-base font-medium text-white mt-3">{pub.journal}</p>}
                    {pub.conference && <p className="text-base font-medium text-white mt-3">{pub.conference}</p>}
                  </div>
                  <div className="text-right ml-4">
                    <Badge variant="secondary" className="bg-chart-3/90 text-white border border-chart-3 px-4 py-2 text-lg font-bold shadow-md hover:bg-chart-3 mb-2">
                      {pub.type}
                    </Badge>
                    <p className="text-sm text-muted-foreground">{pub.date}</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function SkillsContent() {
  const skillCategories = [
    {
      category: "Teaching & Training",
      skills: [
        "Business Administration",
        "Human Resource Management",
        "Marketing",
        "Information Technology",
        "Organizational Behavior",
      ],
      color: "chart-1",
    },
    {
      category: "Research & Analysis",
      skills: [
        "Organizational Culture",
        "Statistical Modeling",
        "Case Study Analysis",
        "Academic Writing",
        "Data Analysis",
      ],
      color: "chart-2",
    },
    {
      category: "Management",
      skills: [
        "Project Management",
        "Administrative Work",
        "Public Relations",
        "Workshop Coordination",
        "Team Leadership",
      ],
      color: "chart-3",
    },
    {
      category: "Technical",
      skills: [
        "Information Technology",
        "Statistical Software",
        "Research Methodologies",
        "Academic Publishing",
        "Curriculum Development",
      ],
      color: "chart-4",
    },
    {
      category: "Academic Writing",
      skills: [
        "Academic Writing",
        "Data Analysis",
        "Statistical Software",
        "Research Methodologies",
        "Curriculum Development",
      ],
      color: "chart-5",
    },
  ]

  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Skills & Expertise</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            className="floating-card"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
          >
            <Card
              className={`colorful-card hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border-l-4 border-l-${category.color}`}
            >
              <CardHeader>
                <CardTitle className={`text-2xl text-white font-bold`}>{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05, duration: 0.4 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      <Badge
                        variant="secondary"
                        className={`skill-badge bg-${category.color}/90 text-white hover:bg-${category.color} hover:text-white border border-${category.color} px-6 py-3 text-lg font-bold shadow-md hover:shadow-lg`}
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}


function PersonalContent() {
  return (
    <div className="space-y-8">
      <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Personal Details</h2>
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="floating-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="colorful-card hover:shadow-2xl transition-all duration-500 border-l-4 border-l-chart-5">
            <CardHeader>
              <CardTitle className="text-3xl text-chart-5 text-center mb-6 flex items-center justify-center gap-3">
                <User className="h-8 w-8" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-chart-5" />
                    <div>
                      <p className="font-semibold">Date of Birth</p>
                      <p className="text-muted-foreground">19th November, 1975</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-chart-5" />
                    <div>
                      <p className="font-semibold">Nationality</p>
                      <p className="text-muted-foreground">Indian</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Heart className="h-5 w-5 text-chart-5" />
                    <div>
                      <p className="font-semibold">Marital Status</p>
                      <p className="text-muted-foreground">Married</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5 text-chart-5" />
                    <div>
                      <p className="font-semibold">Spouse</p>
                      <p className="text-muted-foreground">Prof. Sujoy Bhattacharya</p>
                      <p className="text-sm text-muted-foreground">Associate Professor, Edinburgh Napier University</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className="bg-chart-5/80 text-white border border-chart-5 px-4 py-2 text-base font-semibold hover:bg-chart-5">Visa Status</Badge>
                    <p className="text-muted-foreground">Dependent Visa with right to work</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className="bg-chart-5/80 text-white border border-chart-5 px-4 py-2 text-base font-semibold hover:bg-chart-5">NI Number</Badge>
                    <p className="text-muted-foreground">RY159377B</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
