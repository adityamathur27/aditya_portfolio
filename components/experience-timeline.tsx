"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, MapPin, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  achievements: string[];
}

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 sm:left-8 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-gradient-to-b from-primary to-primary/30" />

        {experiences.map((experience, index) => (
          <motion.div
            key={experience.title}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`relative flex items-center mb-8 sm:mb-12 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Timeline Dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.2 + 0.3 }}
              className="absolute left-4 sm:left-6 md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded-full border-2 sm:border-4 border-background shadow-lg z-10"
            />

            {/* Content */}
            <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"} ml-12 sm:ml-16 md:ml-0`}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                  <CardContent className="p-4 sm:p-6">
                    <div className="mb-3 sm:mb-4">
                      <Badge variant="secondary" className="mb-2 text-xs px-2 py-1">
                        {index === 0 ? "Current Role" : "Previous Role"}
                      </Badge>
                      <h3 className="text-lg sm:text-xl font-semibold text-primary mb-1 leading-tight">
                        {experience.title}
                      </h3>
                      <div className="flex flex-col gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-3 h-3 sm:w-4 sm:h-4" />
                          {experience.company}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                          {experience.location}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        {experience.duration}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed">
                      {experience.description}
                    </p>

                    <div>
                      <h4 className="font-semibold mb-2 sm:mb-3 text-xs sm:text-sm">Key Achievements:</h4>
                      <ul className="space-y-1 sm:space-y-2">
                        {experience.achievements.map((achievement, achIndex) => (
                          <motion.li
                            key={achIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.2 + achIndex * 0.1 }}
                            className="flex items-start gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                          >
                            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-primary mt-0.5 flex-shrink-0" />
                            {achievement}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}