"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const bannerSlides = [
  {
    id: 1,
    image: "/motorcycle-students-learning-to-ride-safely.jpg",
    title: "Aprende a Manejar con Seguridad",
    description:
      "Academia habilitada por el Gobierno de la Ciudad de Buenos Aires. Formación profesional para una conducción responsable.",
    buttonText: "Más Información",
    buttonLink: "#servicios",
  },
  {
    id: 2,
    image: "/professional-motorcycle-instructor-teaching.jpg",
    title: "Instructores Certificados",
    description:
      "Nuestro equipo de profesionales te guiará en cada paso del aprendizaje para que conduzcas con confianza.",
    buttonText: "Ver Cursos",
    buttonLink: "#servicios",
  },
  {
    id: 3,
    image: "/modern-motorcycles-for-training.jpg",
    title: "Equipos Modernos y Seguros",
    description: "Contamos con motocicletas en excelente estado y todos los elementos de seguridad necesarios.",
    buttonText: "Contactanos",
    buttonLink: "#contacto",
  },
]

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length)
  }

  return (
    <section id="inicio" className="relative h-screen overflow-hidden">
      {bannerSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">{bannerSlides[currentSlide].title}</h1>
          <p className="text-lg md:text-xl mb-8 text-pretty max-w-2xl mx-auto">
            {bannerSlides[currentSlide].description}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-3"
          >
            <a href={bannerSlides[currentSlide].buttonLink}>{bannerSlides[currentSlide].buttonText}</a>
          </Button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
        aria-label="Siguiente slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {bannerSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
