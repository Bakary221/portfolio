"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Globe,
  ChevronDown,
  Code,
  Award,
  GraduationCap,
  Menu,
  X,
  ExternalLink,
  Linkedin,
  Sun,
  Moon,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const technicalSkills = [
    {
      category: "Frontend",
      skills: ["🌐 HTML", "🎨 CSS", "🅱️ Bootstrap", "🟨 JavaScript", "⚛️ React", "📱 React Native"],
      icon: "🎨",
      color: "from-pink-500 to-rose-500",
    },
    {
      category: "Backend",
      skills: ["🐘 PHP", "S Symfony", "🟢 Node.js / Express", "🔗 APIs REST", "🔐 JWT", "Z Zod", "☕ Java", "🐍 Python"],
      icon: "⚙️",
      color: "from-blue-500 to-cyan-500",
    },
    {
      category: "Mobile",
      skills: ["🦋 Flutter", "📱 React Native"],
      icon: "📱",
      color: "from-purple-500 to-indigo-500",
    },
    {
      category: "Bases de données",
      skills: ["🗄️ MySQL", "🐘 PostgreSQL", "P Prisma"],
      icon: "🗄️",
      color: "from-green-500 to-emerald-500",
    },
    {
      category: "Outils / DevOps / Autres",
      skills: ["🐙 Git & GitHub", "M MVC (sans POO)", "📄 JSON", "🐧 Linux / Bash", "C", "C++", "R", "Lisp"],
      icon: "🛠️",
      color: "from-orange-500 to-yellow-500",
    },
  ]

  const projects = [
    {
      id: 1,
      name: "Application de gestion des promotions (PHP MVC)",
      description:
        "Un système web permettant la gestion des promotions avec ajout, affichage, pagination, référentiels, statut et stockage JSON.",
      longDescription:
        "Un système web permettant la gestion des promotions avec ajout, affichage, pagination, référentiels, statut et stockage JSON. Technologies : PHP, HTML/CSS, MVC sans POO, JSON, Sessions",
      technologies: ["PHP", "HTML/CSS", "MVC sans POO", "JSON", "Sessions"],
      github: "#",
      link: undefined,
      image: "/placeholder.svg?height=300&width=500",
      status: "Terminé",
      year: "2024",
              gradient: "from-green-600 to-green-400",
    },
    {
      id: 2,
      name: "Annuaire téléphonique (PHP MVC Console/Web)",
      description:
        "Une application permettant l'ajout, la modification, le filtrage et l'affichage de contacts et numéros téléphoniques, avec validations strictes.",
      longDescription:
        "Une application permettant l'ajout, la modification, le filtrage et l'affichage de contacts et numéros téléphoniques, avec validations strictes. Technologies : PHP, JSON, Sessions, MVC sans POO",
      technologies: ["PHP", "JSON", "Sessions", "MVC sans POO"],
      github: "#",
      link: undefined,
      image: "/placeholder.svg?height=300&width=500",
      status: "Terminé",
      year: "2024",
      gradient: "from-green-600 to-teal-600",
    },
    {
      id: 3,
      name: "Système de réservation de biens (Console PHP)",
      description:
        "Gestion des propriétaires, biens, réservations, validation, archivage et paiements.",
      longDescription:
        "Gestion des propriétaires, biens, réservations, validation, archivage et paiements. Technologies : PHP, Fichiers, Fonctions anonymes, Sessions",
      technologies: ["PHP", "Fichiers", "Fonctions anonymes", "Sessions"],
      github: "#",
      link: undefined,
      image: "/placeholder.svg?height=300&width=500",
      status: "Terminé",
      year: "2024",
      gradient: "from-purple-600 to-pink-600",
    },
    {
      id: 4,
      name: "Application mobile de location de voitures (Flutter)",
      description:
        "Application mobile de gestion de location de véhicules avec comptes, réservation et gestion des utilisateurs.",
      longDescription:
        "Application mobile de gestion de location de véhicules avec comptes, réservation et gestion des utilisateurs. Technologies : Flutter, Dart, Firebase ou JSON",
      technologies: ["Flutter", "Dart", "Firebase", "JSON"],
      github: "#",
      link: undefined,
      image: "/placeholder.svg?height=300&width=500",
      status: "Terminé",
      year: "2024",
      gradient: "from-emerald-600 to-cyan-600",
    },
    {
      id: 5,
      name: "Projet médical – prise de rendez-vous en ligne",
      description:
        "Projet startup visant à digitaliser la gestion des rendez-vous médicaux au Sénégal.",
      longDescription:
        "Projet startup visant à digitaliser la gestion des rendez-vous médicaux au Sénégal. Technologies : React / Node.js / MySQL (ou selon cahier des charges)",
      technologies: ["React", "Node.js", "MySQL"],
      github: "#",
      link: undefined,
      image: "/placeholder.svg?height=300&width=500",
      status: "En développement",
      year: "2024",
      gradient: "from-orange-600 to-red-600",
    },
  ]

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const floatingAnimation = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle("dark")
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "education", "contact"]
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const themeClasses = isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"

  return (
    <div className={`min-h-screen transition-colors duration-500 ${themeClasses}`}>
      {/* Cursor follower */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-gradient-to-r from-green-500 to-green-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
      />

      {/* Vagues animées en arrière-plan */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10">
        <motion.div
          className={`absolute -bottom-32 left-0 w-full h-64 ${isDarkMode ? "bg-gradient-to-t from-green-900 to-transparent" : "bg-gradient-to-t from-green-100 to-transparent"}`}
          animate={{
            x: [-100, 100, -100],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            clipPath: "polygon(0 50%, 100% 80%, 100% 100%, 0% 100%)",
          }}
        />
        <motion.div
          className={`absolute -bottom-16 left-0 w-full h-48 ${isDarkMode ? "bg-gradient-to-t from-green-800 to-transparent" : "bg-gradient-to-t from-green-200 to-transparent"}`}
          animate={{
            x: [100, -100, 100],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            clipPath: "polygon(0 70%, 100% 40%, 100% 100%, 0% 100%)",
          }}
        />
      </div>

      {/* Floating particles avec plus d'effets */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${i % 3 === 0 ? "w-3 h-3" : i % 3 === 1 ? "w-2 h-2" : "w-1 h-1"} ${
              isDarkMode
                ? i % 4 === 0
                  ? "bg-green-400"
                  : i % 4 === 1
                    ? "bg-green-500"
                    : i % 4 === 2
                      ? "bg-green-300"
                      : "bg-green-600"
                : i % 4 === 0
                  ? "bg-green-200"
                  : i % 4 === 1
                    ? "bg-green-300"
                    : i % 4 === 2
                      ? "bg-green-100"
                      : "bg-green-400"
            } opacity-30`}
            animate={{
              x: [0, Math.random() * 200 - 100, Math.random() * 150 - 75],
              y: [0, Math.random() * 200 - 100, Math.random() * 150 - 75],
              scale: [1, 1.5, 0.8, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Étoiles scintillantes */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute text-yellow-400"
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.5],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: Math.random() * 4,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 8 + 8}px`,
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full ${isDarkMode ? "bg-gray-900/90" : "bg-white/90"} backdrop-blur-md z-40 border-b ${isDarkMode ? "border-gray-700" : "border-gray-200"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent"
            >
              Bakary Diassy
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {[
                { id: "home", label: "Accueil" },
                { id: "about", label: "À propos" },
                { id: "skills", label: "Compétences" },
                { id: "projects", label: "Projets" },
                { id: "education", label: "Formation" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors ${
                    activeSection === item.id
                      ? "text-green-600 font-semibold"
                      : `${isDarkMode ? "text-gray-300 hover:text-green-400" : "text-gray-600 hover:text-green-600"}`
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}

              {/* Dark mode toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleDarkMode}
                className={`p-2 rounded-full ${isDarkMode ? "bg-gray-800 text-yellow-400" : "bg-gray-100 text-gray-600"} transition-colors`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleDarkMode}
                className={`p-2 rounded-full ${isDarkMode ? "bg-gray-800 text-yellow-400" : "bg-gray-100 text-gray-600"} transition-colors`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
              <motion.button whileTap={{ scale: 0.95 }} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden py-4 border-t border-gray-200"
              >
                {[
                  { id: "home", label: "Accueil" },
                  { id: "about", label: "À propos" },
                  { id: "skills", label: "Compétences" },
                  { id: "projects", label: "Projets" },
                  { id: "education", label: "Formation" },
                  { id: "contact", label: "Contact" },
                ].map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left py-2 ${isDarkMode ? "text-gray-300 hover:text-green-400" : "text-gray-600 hover:text-green-600"} transition-colors`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className={`pt-20 min-h-screen flex items-center ${isDarkMode ? "bg-gradient-to-br from-gray-900 to-gray-800" : "bg-gradient-to-br from-green-50 to-green-100"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center space-x-2"
                >
                  <Sparkles className="text-yellow-500" size={24} />
                  <span className={`${isDarkMode ? "text-gray-300" : "text-gray-600"} font-medium`}>
                    Développeur Full Stack
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className={`text-4xl md:text-5xl lg:text-6xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"}`}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    Salut, je suis{" "}
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, type: "spring", stiffness: 200 }}
                    className="bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent inline-block"
                    whileHover={{
                      scale: 1.1,
                      textShadow: "0px 0px 8px rgba(59,130,246,0.8)",
                    }}
                  >
                    Bakary
                  </motion.span>
                </motion.h1>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className={`text-2xl lg:text-3xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} font-light`}
                >
                  Développeur Full Stack Web & Mobile
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className={`text-lg ${isDarkMode ? "text-gray-400" : "text-gray-600"} leading-relaxed`}
                >
                  Passionné par la création de solutions numériques innovantes et utiles. Avec plusieurs années d'apprentissage, de pratique et de projets concrets, j'allie rigueur, autonomie et capacité d'adaptation pour transformer les idées en applications fonctionnelles.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => scrollToSection("projects")}
                    className="bg-gradient-to-r from-green-600 to-green-400 hover:from-green-700 hover:to-green-300"
                  >
                    Voir mes projets
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="outline" onClick={() => scrollToSection("contact")}>
                    Me contacter
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className={`flex items-center space-x-6 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="mailto:email@example.com"
                  className={`flex items-center space-x-2 ${isDarkMode ? "hover:text-blue-400" : "hover:text-blue-600"} transition-colors`}
                >
                  <Mail size={20} />
                  <span>bakarydiassy28@gmail.com</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://github.com/Bakary221"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-2 ${isDarkMode ? "hover:text-blue-400" : "hover:text-blue-600"} transition-colors`}
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="https://www.linkedin.com/in/bakary221"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-2 ${isDarkMode ? "hover:text-blue-400" : "hover:text-blue-600"} transition-colors`}
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 2, -2, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    scale: 1.05,
                    rotate: 5,
                    transition: { duration: 0.3 },
                  }}
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 p-2 relative overflow-hidden"
                >
                  {/* Effet de brillance qui tourne */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    style={{ transformOrigin: "center" }}
                  />
                  <Image
                    src="/Bakary_Costume.png"
                    alt="Bakary"
                    width={320}
                    height={320}
                    className="w-full h-full rounded-full object-center relative z-10"
                  />
                </motion.div>

                {/* Icônes flottantes autour de la photo */}
                <motion.div
                  animate={{
                    rotate: 360,
                    y: [0, -5, 0],
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                    y: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                  }}
                  className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 rounded-full p-4 shadow-lg"
                >
                  <Code className="text-green-600" size={32} />
                </motion.div>

                <motion.div
                  animate={{
                    rotate: -360,
                    x: [0, 5, 0],
                  }}
                  transition={{
                    rotate: { duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                    x: { duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                  }}
                  className="absolute -top-4 -left-4 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg"
                >
                  <span className="text-2xl">💻</span>
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute top-1/2 -right-8 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg"
                >
                  <span className="text-lg">🚀</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center mt-16"
          >
            <motion.button
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              onClick={() => scrollToSection("about")}
              className={`${isDarkMode ? "text-gray-400 hover:text-green-400" : "text-gray-400 hover:text-green-600"} transition-colors`}
            >
              <ChevronDown size={32} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"} mb-4`}>
              À Propos de Moi
            </h2>
            <p className={`text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} max-w-3xl mx-auto`}>
              Développeur passionné avec une approche créative du développement web et du design
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <p className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                Curieux, pragmatique et orienté résultat, je conçois et développe des solutions digitales modernes en backend, frontend et mobile. Je travaille aussi bien seul qu'en équipe et je m'investis dans chaque projet avec sérieux et créativité.
              </p>
              <p className={`text-lg ${isDarkMode ? "text-gray-300" : "text-gray-700"} leading-relaxed`}>
                Mon objectif : évoluer en tant qu'ingénieur logiciel polyvalent et bâtir une expertise solide dans le développement de plateformes web et mobiles à forte valeur ajoutée.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { number: "5+", label: "Projets Réalisés", color: "text-blue-600", delay: 0 },
                { number: "14+", label: "Technologies", color: "text-purple-600", delay: 0.1 },
                { number: "4", label: "Années d'Études IT", color: "text-green-600", delay: 0.2 },
                { number: "8", label: "Certifications", color: "text-orange-600", delay: 0.3 },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ delay: stat.delay }}
                >
                  <Card
                    className={`text-center p-6 ${isDarkMode ? "bg-gray-700 border-gray-600" : "bg-white"} hover:shadow-lg transition-all duration-300`}
                  >
                    <CardContent className="space-y-2">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: stat.delay + 0.2, type: "spring" }}
                        className={`text-3xl font-bold ${stat.color}`}
                      >
                        {stat.number}
                      </motion.div>
                      <div className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"} mb-4`}>
              Mes Compétences
            </h2>
            <p className={`text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} max-w-3xl mx-auto`}>
              Technologies et outils que je maîtrise pour créer des solutions complètes
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {technicalSkills.map((category, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  className={`hover:shadow-xl transition-all duration-300 ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} overflow-hidden group`}
                >
                  <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                  <CardContent className="p-6">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center space-x-3 mb-4"
                    >
                      <span className="text-2xl">{category.icon}</span>
                      <h3 className={`text-xl font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                        {category.category}
                      </h3>
                    </motion.div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skillIndex}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: skillIndex * 0.1 }}
                          whileHover={{ scale: 1.1 }}
                        >
                          <Badge
                            variant="secondary"
                            className="text-sm hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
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
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"} mb-4`}>Mes Projets</h2>
            <p className={`text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} max-w-3xl mx-auto`}>
              Découvrez quelques-uns de mes projets les plus significatifs
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <Card
                  className={`overflow-hidden hover:shadow-2xl transition-all duration-500 ${isDarkMode ? "bg-gray-700 border-gray-600" : "bg-white"} group`}
                >
                  <div className="relative overflow-hidden">
                    <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.name}
                        width={500}
                        height={300}
                        className="w-full h-48 object-cover"
                      />
                    </motion.div>
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                    />
                    <div className="absolute top-4 right-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Badge variant={project.status === "Terminé" ? "default" : "secondary"}>{project.status}</Badge>
                      </motion.div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className={`text-xl font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                        {project.name}
                      </h3>
                      <span className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                        {project.year}
                      </span>
                    </div>
                    <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"} mb-4`}>{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.div
                          key={techIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: techIndex * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          <Badge variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      {project.github && (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button variant="outline" size="sm" asChild>
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github size={16} className="mr-2" />
                              Code
                            </a>
                          </Button>
                        </motion.div>
                      )}
                      {project.link && (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button size="sm" asChild>
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink size={16} className="mr-2" />
                              Démo
                            </a>
                          </Button>
                        </motion.div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-20 ${isDarkMode ? "bg-gray-900" : "bg-gray-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"} mb-4`}>
              Formation & Certifications
            </h2>
            <p className={`text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} max-w-3xl mx-auto`}>
              Mon parcours académique et mes certifications professionnelles
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card
                className={`p-6 h-full ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} hover:shadow-xl transition-all duration-300`}
              >
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                      <GraduationCap className="text-blue-600" size={24} />
                    </motion.div>
                    <h3 className={`text-xl font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                      Formation Académique
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <motion.div whileHover={{ x: 5 }} className="border-l-4 border-blue-500 pl-4">
                      <h4 className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                        Formation Développeur Full Stack Web & Mobile
                      </h4>
                      <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        Sonatel Academy – École du Code
                      </p>
                      <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>En cours</p>
                    </motion.div>
                    <motion.div whileHover={{ x: 5 }} className="border-l-4 border-purple-500 pl-4">
                      <h4 className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                        Licence en Systèmes d’Information
                      </h4>
                      <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>Université Gaston Berger de Saint-Louis (UGB)</p>
                      <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                        En cours
                      </p>
                    </motion.div>
                  <motion.div whileHover={{ x: 5 }} className="border-l-4 border-green-500 pl-4">
                    <h4 className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                      Baccalauréat S1 (Série Scientifique)
                    </h4>
                    <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>Lycée Camp Marchand de Rufisque</p>
                    <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                      2020
                    </p>
                  </motion.div>
                  <motion.div whileHover={{ x: 5 }} className="border-l-4 border-orange-500 pl-4">
                    <h4 className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                      Certifications
                    </h4>
                    <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      8 certifications dans le domaine du développement et du numérique (formations techniques et spécialisées), renforçant mon expertise et ma crédibilité.
                    </p>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card
                className={`p-6 h-full ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} hover:shadow-xl transition-all duration-300`}
              >
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                      <Award className="text-green-600" size={24} />
                    </motion.div>
                    <h3 className={`text-xl font-semibold ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                      Certifications
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <motion.div whileHover={{ x: 5 }} className="border-l-4 border-green-500 pl-4">
                      <h4 className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                        Python
                      </h4>
                      <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>Meta</p>
                      <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>2024</p>
                    </motion.div>
                    <motion.div whileHover={{ x: 5 }} className="border-l-4 border-orange-500 pl-4">
                      <h4 className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-gray-900"}`}>
                        C et C++
                      </h4>
                      <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>OpenClassroom</p>
                      <p className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>2024</p>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${isDarkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold ${isDarkMode ? "text-white" : "text-gray-900"} mb-4`}>Contactez-moi</h2>
            <p className={`text-xl ${isDarkMode ? "text-gray-300" : "text-gray-600"} max-w-3xl mx-auto`}>
              Intéressé par une collaboration ? N'hésitez pas à me contacter !
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className={`text-2xl font-semibold ${isDarkMode ? "text-white" : "text-gray-900"} mb-6`}>
                  Informations de Contact
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "bakarydiassy28@gmail.com",
                      href: "mailto:bakarydiassy28@gmail.com",
                      color: "bg-blue-100 text-blue-600",
                    },
                    {
                      icon: Phone,
                      label: "Téléphone",
                      value: "+221 77 862 70 52",
                      href: "tel:+221778627052",
                      color: "bg-green-100 text-green-600",
                    },
                    {
                      icon: MapPin,
                      label: "Localisation",
                      value: "Dakar, Sénégal",
                      href: null,
                      color: "bg-purple-100 text-purple-600",
                    },
                  ].map((contact, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-4"
                    >
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`p-3 rounded-full ${isDarkMode ? "bg-gray-700" : contact.color}`}
                      >
                        <contact.icon className={isDarkMode ? "text-blue-400" : ""} size={20} />
                      </motion.div>
                      <div>
                        <p className={`font-medium ${isDarkMode ? "text-white" : "text-gray-900"}`}>{contact.label}</p>
                        {contact.href ? (
                          <a
                            href={contact.href}
                      className={`${isDarkMode ? "text-green-400 hover:text-green-300" : "text-green-600 hover:underline"} transition-colors`}
                          >
                            {contact.value}
                          </a>
                        ) : (
                          <p className={`${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>{contact.value}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className={`text-xl font-semibold ${isDarkMode ? "text-white" : "text-gray-900"} mb-4`}>
                  Suivez-moi
                </h3>
                <div className="flex space-x-4">
                  {[
                    {
                      icon: Github,
                      href: "https://github.com/Bakary221",
                      color: "hover:bg-gray-200 dark:hover:bg-gray-600",
                    },
                    {
                      icon: Globe,
                      href: "https://projetchat.vercel.app/",
                      color: "hover:bg-blue-200 dark:hover:bg-blue-800",
                    },
                    {
                      icon: Linkedin,
                      href: "https://www.linkedin.com/in/bakary221",
                      color: "hover:bg-blue-200 dark:hover:bg-blue-800",
                    },
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`${isDarkMode ? "bg-gray-700" : "bg-gray-100"} ${social.color} p-3 rounded-full transition-colors`}
                    >
                      <social.icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card
                className={`p-6 ${isDarkMode ? "bg-gray-700 border-gray-600" : "bg-white"} hover:shadow-xl transition-all duration-300`}
              >
                <CardContent>
                  <h3 className={`text-xl font-semibold ${isDarkMode ? "text-white" : "text-gray-900"} mb-6`}>
                    Envoyez-moi un message
                  </h3>
                  <form className="space-y-4">
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <label
                        htmlFor="name"
                        className={`block text-sm font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"} mb-2`}
                      >
                        Nom complet
                      </label>
                      <input
                        type="text"
                        id="name"
                        className={`w-full px-3 py-2 border ${isDarkMode ? "border-gray-600 bg-gray-800 text-white" : "border-gray-300"} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                        placeholder="Votre nom"
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <label
                        htmlFor="email"
                        className={`block text-sm font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"} mb-2`}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        className={`w-full px-3 py-2 border ${isDarkMode ? "border-gray-600 bg-gray-800 text-white" : "border-gray-300"} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                        placeholder="votre@email.com"
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <label
                        htmlFor="message"
                        className={`block text-sm font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"} mb-2`}
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        className={`w-full px-3 py-2 border ${isDarkMode ? "border-gray-600 bg-gray-800 text-white" : "border-gray-300"} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                        placeholder="Votre message..."
                      ></textarea>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-gradient-to-r from-green-600 to-green-400 hover:from-green-700 hover:to-green-300">
                        Envoyer le message
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${isDarkMode ? "bg-green-900" : "bg-green-50"} ${isDarkMode ? "text-white" : "text-green-900"} py-12`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent mb-4"
            >
              Bakary Diassy
            </motion.div>
            <p className={`${isDarkMode ? "text-green-200" : "text-green-700"} mb-6`}>Développeur Full Stack Web & Mobile passionné par l'innovation</p>
            <div className="flex justify-center space-x-6">
              {[
                { icon: Mail, href: "mailto:bakarydiassy28@gmail.com" },
                { icon: Github, href: "https://github.com/Bakary221" },
                { icon: Phone, href: "tel:+221778627052" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/bakary" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`${isDarkMode ? "text-green-200 hover:text-white" : "text-green-700 hover:text-green-900"} transition-colors`}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
            <div className={`mt-8 pt-8 border-t ${isDarkMode ? "border-green-700" : "border-green-300"} ${isDarkMode ? "text-green-200" : "text-green-600"} text-sm`}>
              © 2024 Bakary Diassy. Tous droits réservés.
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
