"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { FileText, Users, Presentation } from "lucide-react"

const publications = [
  {
    title: "Case analysis of 'Tata Steel'",
    authors: "Bhattacharya S and Bhattacharya S",
    journal: "Vikalpa, Journal of IIM Ahmedabad",
    year: "May 2010",
    type: "Case Study",
  },
  {
    title: "Ayurvedic preparation in the treatment of Nutritional Anaemia",
    authors: "Prakash B, Singh S, & Bhattacharya S",
    journal: "Indian J. Hemat & Blood Transf.",
    year: "2000",
    volume: "Vol. 18: No. 4; 79-83",
    type: "Research Article",
  },
]

const conferences = [
  {
    title: "E-commerce and Insurance Industry: The flourishing of a Symbiotic Relationship",
    event: "Fourth National Conference at Prestige Institute of Management and Research, Indore",
    date: "January 30-31, 2002",
  },
  {
    title: "Organizational problem in Management",
    event:
      "First International Conference on Vedic values & Corp. Excellence - Gurukul Kangri University and Shantikunj, Hardwar",
    date: "February 22-24, 2002",
  },
  {
    title: "Strategic Challenges of HR in New Millennium",
    event:
      "International Conference at Department of Management studies Technological institute of Textile & Science, Bhiwani",
    date: "March 9, 2002",
  },
  {
    title: "Problems and Prospects of Management Education in India",
    event: "UGC National Seminar at Jai Narayan Vyas University, Jodhpur",
    date: "March 10-11, 2002",
  },
]

const workshops = [
  "Recent Advances in Human Resource - IIT-Kharagpur (March 22-27, 2010)",
  "Reconfigurable Manufacturing Systems - IIT-Kharagpur (February 15-19, 2010)",
  "Statistical Modelling for Data Analysis (SMDA) - IIT-Kharagpur (November 30 - December 11, 2009)",
  "3rd National Case writing Workshop - Prestige Institute of Management Gwalior (January 10-12, 2003)",
  "Communication for teachers - Q.I.P. Centre, IIT Roorkee (July 7-12, 2002)",
  "Effective Teacher - Q.I.P. Centre, IIT Roorkee (June 30 - July 5, 2002)",
  "Human Values & Professional Ethics - Q.I.P. Centre, IIT Roorkee (March 18-22, 2002)",
]

export function ResearchSection() {
  return (
    <section id="research" className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Research & Publications</h2>
          <div className="h-1 w-16 bg-primary rounded"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <FileText className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-semibold">Publications</h3>
            </div>
            <div className="space-y-4">
              {publications.map((pub, index) => (
                <Card key={index} className="p-6">
                  <div className="mb-3">
                    <span className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">{pub.type}</span>
                  </div>
                  <h4 className="font-semibold text-lg mb-2 text-balance">{pub.title}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{pub.authors}</p>
                  <p className="text-sm text-primary font-medium">{pub.journal}</p>
                  <p className="text-sm text-muted-foreground">
                    {pub.year} {pub.volume && `• ${pub.volume}`}
                  </p>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <Presentation className="h-6 w-6 text-primary" />
              <h3 className="text-2xl font-semibold">Conference Presentations</h3>
            </div>
            <div className="space-y-4">
              {conferences.map((conf, index) => (
                <Card key={index} className="p-4">
                  <h4 className="font-medium mb-2 text-balance">{conf.title}</h4>
                  <p className="text-sm text-muted-foreground mb-1">{conf.event}</p>
                  <p className="text-xs text-primary font-medium">{conf.date}</p>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <Users className="h-6 w-6 text-primary" />
            <h3 className="text-2xl font-semibold">Professional Development</h3>
          </div>
          <Card className="p-6">
            <h4 className="font-semibold mb-4">Workshops & Training Programs</h4>
            <div className="grid md:grid-cols-2 gap-3">
              {workshops.map((workshop, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">{workshop}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
