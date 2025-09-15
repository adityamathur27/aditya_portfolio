"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState("All");

  const techCategories = {
    "Frontend": [
      { name: "React.js", level: 70, color: "text-blue-600" },
      { name: "Next.js", level: 65, color: "text-gray-800 dark:text-white" },
      { name: "TypeScript", level: 65, color: "text-blue-700" },
      { name: "Tailwind CSS", level: 82, color: "text-cyan-600" },
      { name: "JavaScript", level: 90, color: "text-yellow-600" },
      { name: "HTML5/CSS3", level: 95, color: "text-orange-600" }
    ],
    "Backend": [
      { name: "Spring Boot", level: 90, color: "text-green-700" },
      { name: "Kafka", level: 82, color: "text-gray-700" },
      { name: "Java", level: 78, color: "text-red-600" },
      { name: "SAGA Pattern", level: 70, color: "text-purple-600" },
      { name: "RESTful APIs", level: 88, color: "text-blue-500" }
    ],
    "Database": [
      { name: "MongoDB", level: 65, color: "text-green-500" },
      { name: "PostgreSQL", level: 90, color: "text-blue-800" },
      { name: "MySQL", level: 82, color: "text-blue-600" }
    ],
    "DevOps": [
      { name: "Docker", level: 75, color: "text-blue-600" },
      { name: "AWS", level: 80, color: "text-orange-500" },
      { name: "Git/GitHub", level: 90, color: "text-gray-800 dark:text-white" }
    ]
  };

  const categories = ["All", ...Object.keys(techCategories)];

  const getAllTech = () => {
    return Object.entries(techCategories).flatMap(([category, techs]) =>
      techs.map(tech => ({ ...tech, category }))
    );
  };

  const getFilteredTech = () => {
    if (activeCategory === "All") {
      return getAllTech();
    }
    return techCategories[activeCategory as keyof typeof techCategories]?.map(tech => ({
      ...tech,
      category: activeCategory
    })) || [];
  };

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Tech <span className="text-primary">Stack</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Technologies I work with to build modern web applications
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted hover:bg-muted/80"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Tech Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6"
        >
          {getFilteredTech().map((tech, index) => (
            <motion.div
              key={`${tech.name}-${tech.category}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="group"
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardContent className="p-3 sm:p-4 md:p-6 text-center">
                  <div className={`text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 ${tech.color} group-hover:scale-110 transition-transform duration-300`}>
                    {getTechIcon(tech.name)}
                  </div>
                  <h3 className="font-semibold text-xs sm:text-sm mb-1 sm:mb-2 leading-tight">{tech.name}</h3>
                  <div className="w-full bg-muted rounded-full h-1.5 sm:h-2 mb-1 sm:mb-2">
                    <motion.div
                      className="bg-gradient-to-r from-primary to-primary/80 h-1.5 sm:h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tech.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{tech.level}%</span>
                  <Badge variant="outline" className="mt-1 sm:mt-2 text-xs">
                    {tech.category}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function getTechIcon(techName: string) {
  const icons: { [key: string]: string } = {
    "React.js": "⚛️",
    "Next.js": "▲",
    "TypeScript": "📘",
    "Tailwind CSS": "🎨",
    "JavaScript": "📜",
    "HTML5/CSS3": "🌐",
    "Node.js": "💚",
    "Spring Boot": "🍃",
    "Express.js": "🚀",
    "Java": "☕",
    "RESTful APIs": "🔗",
    "MongoDB": "🍃",
    "PostgreSQL": "🐘",
    "MySQL": "🐬",
    "Docker": "🐳",
    "AWS": "☁️",
    "Git/GitHub": "📚",
    "Kafka": "📨"
  };

  return icons[techName] || "⚙️";
}