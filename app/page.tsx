"use client";

import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Calendar, Building2, GraduationCap } from "lucide-react";
import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/mobile-nav";
import AnimatedBackground from "@/components/animated-background";
import TechStack from "@/components/tech-stack";
import ProjectCard from "@/components/project-card";
import ExperienceTimeline from "@/components/experience-timeline";
import ContactForm from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const projects = [
    {
      title: "FCI Sumerpur",
      description: "Official college website for FCI Sumerpur with comprehensive information about courses, faculty, admissions, and campus facilities. Built with modern web technologies for optimal user experience.",
      image: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["React.js", "Tailwind CSS", "CSS"],
      github: "https://github.com/adityamathur27/FCISumperpur",
      demo: "https://fcisumerpur.in",
      category: "Web Development"
    },
    {
      title: "Alumni Portal - IHM Jodhpur(Currently working on it)",
      description: "Secure alumni and faculty portal for IHM Jodhpur with membership management, event tracking, and comprehensive profile system. Features Google Auth, OTP integration, and robust Spring Boot backend with CQRS pattern.",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["Next.js", "Spring Boot", "PostgreSQL", "Google Auth", "Tailwind CSS", "CQRS"],
      github: "https://github.com/adityamathur27/Alumni_Portal",
      demo: "https://ihm-alumni.vercel.app",
      category: "Full Stack"
    },
    {
      title: "Weather Forecast App",
      description: "Comprehensive weather application with current conditions, 7-day forecasts, interactive maps, location-based services, and beautiful data visualizations with weather animations.",
      image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["React.js", "Weather API", "Chart.js", "Geolocation", "CSS3"],
      github: "https://github.com/adityamathur0501/weather-app",
      demo: "https://weather-forecast-demo.vercel.app",
      category: "API Integration"
    },
    {
    title: "Order Management System",
    description: "A Spring Boot microservices-based Order Management System with Kafka event-driven communication, Resilience4j Circuit Breaker for fault tolerance, PostgreSQL for data persistence, and AWS EC2 deployment. Implements real-world e-commerce workflows with order creation, inventory management, payment processing, and shipping integration.",
    image: "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800",
    tech: [ "Spring Boot", "Kafka", "Resilience4j", "PostgreSQL", "Docker", "AWS EC2" ],
    github: "https://github.com/adityamathur0501/order-management-system",
    demo: "https://order-management-demo.vercel.app",
    category: "Microservices Architecture"
    }
  ];

  const experiences = [
    {
      title: "Java Developer",
      company: "Tata Consultancy Services",
      location: "Noida India",
      duration: "June 2024 - Present",
      description: " Java Backend & Full Stack Developer skilled in Spring Boot, Microservices, Kafka, React.js, and AWS,delivering scalable and secure systems",
      achievements: [
         "Developed and optimized 15+ REST APIs using Spring Boot", 
         "Reducing procurement latency by 20%.",
         "Implemented Apache Kafka for async communication and integrated Saga Pattern for distributed workflows.",
         "Applied Resilience4j Circuit Breakers to enhance service reliability and fault tolerance.",
         "Deployed microservices on AWS EC2, S3, RDS with secure IAM policies; containerized services using Docker.",
         "Automated documentation via Swagger, reducing integration time by 40%; collaborated in Agile with QA and DevOps"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnimatedBackground />
      
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b"
      >
        <nav className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary via-purple-500 to-emerald-500 bg-clip-text text-transparent"
          >
            Aditya Mathur
          </motion.div>
          <div className="flex items-center space-x-3 sm:space-x-6">
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="#about"
              className="hidden sm:block text-sm font-medium hover:text-primary transition-colors"
            >
              About
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="hidden sm:block text-sm font-medium hover:text-primary transition-colors"
            >
              Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="#experience"
              className="hidden sm:block text-sm font-medium hover:text-primary transition-colors"
            >
              Experience
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="hidden sm:block text-sm font-medium hover:text-primary transition-colors"
            >
              Contact
            </motion.a>
            <MobileNav />
            <ThemeToggle />
          </div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container mx-auto px-4 sm:px-6 text-center z-10"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-primary via-purple-500 to-emerald-500 bg-clip-text text-transparent">
                Aditya Mathur
              </span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-6 sm:mb-8"
            >
              Full Stack Java Developer
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed px-4"
            >
              Passionate about creating innovative full stack solutions using modern technologies. 
              Specialized in React.js, Next.js, Spring Boot, and cloud technologies.
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4 sm:gap-6 justify-center items-center mb-8 sm:mb-12"
          >
            <Button size="lg" className="group relative overflow-hidden w-full sm:w-auto max-w-xs">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2"
              >
                <a
                  href="/Resume/Aditya Mathur Resume.pdf"
                  download="Aditya_Mathur_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:underline"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </a>
              </motion.span>
            </Button>
            
            <div className="flex gap-3 sm:gap-4">
              {[
                { icon: Github, href: "https://github.com/adityamathur27", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/adityam2001/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:adimathur272001@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="p-2 sm:p-3 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="animate-bounce"
          >
            <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
              <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              A passionate Full Stack Developer with expertise in modern web technologies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-4 sm:p-6 md:p-8">
                <CardContent className="space-y-4 sm:space-y-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                      Education
                    </h3>
                    <div className="space-y-2">
                      <p className="font-medium text-sm sm:text-base">Bachelor of Technology - Computer Science Engineering</p>
                      <p className="text-muted-foreground text-sm sm:text-base">SRM Institute of Science & Technology</p>
                      <p className="text-sm text-muted-foreground">2020 - 2024 | CGPA: 8.91/10</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2">
                      <Phone className="w-5 h-5 text-primary" />
                      Contact Info
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p>📞 +91-8302073496</p>
                      <p>✉️ adimathur272001@gmail.com</p>
                      <p>📍 Noida,India</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">My Journey</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                  I'm a dedicated Full Stack Developer with a passion for creating innovative web solutions. 
                  My journey in web development started during my college years, and I've since gained valuable 
                  experience working with modern technologies like React.js, Next.js, Spring Boot, and cloud platforms.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Currently working as a Java Backend Developer at TCS, I focus on building scalable 
                  applications and contributing to open-source projects. I believe in continuous learning 
                  and staying updated with the latest industry trends and best practices.
                </p>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Key Strengths</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Problem Solving", "Team Collaboration", "Agile Development",
                    "Code Review", "Performance Optimization", "Test-Driven Development"
                  ].map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Badge variant="secondary" className="px-2 sm:px-3 py-1 text-xs sm:text-sm">
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <TechStack />

      {/* Projects Section */}
      <section id="projects" className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              A collection of projects showcasing my skills in full-stack development
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Work <span className="text-primary">Experience</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              My professional journey in software development
            </p>
          </motion.div>

          <ExperienceTimeline experiences={experiences} />
        </div>
      </section>

      {/* Contact Section */}
      <ContactForm />

      {/* Footer */}
      <footer className="py-12 border-t bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex justify-center items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
              {[
                { icon: Github, href: "https://github.com/adityamathur27", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/adityam2001/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:adimathur272001@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 sm:p-3 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.a>
              ))}
            </div>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-sm sm:text-base text-muted-foreground px-4"
            >
              © 2024 Aditya Mathur. Built with Next.js, Tailwind CSS & Framer Motion.
            </motion.p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2 px-4">
              Designed & Developed by Aditya Mathur
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}