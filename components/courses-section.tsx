"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Mock data - this will be replaced with database data later
const courseCategories = [
  {
    id: 1,
    title: "Categoría hasta 150cc",
    subtitle: "Requisitos para Iniciar:",
    requirements: ["Edad: a partir de 17 años (con autorización de padres o tutores)", "Manejar actualmente bicicleta"],
    courses: [
      {
        id: 1,
        title: "Curso Básico de Manejo",
        description:
          "Aprende las bases del manejo seguro de motocicletas hasta 150cc. Incluye teoría y práctica en circuito cerrado.",
        price: 15000,
        duration: "8 horas",
        whatsappMessage: "Hola! Me interesa el Curso Básico de Manejo. ¿Podrían darme más información?",
        images: [
          "/course-basic-motorcycle-training-1.jpg",
          "/course-basic-motorcycle-training-2.jpg",
          "/course-basic-motorcycle-training-3.jpg",
        ],
      },
      {
        id: 2,
        title: "Curso Intensivo Fin de Semana",
        description:
          "Curso completo en formato intensivo para obtener tu licencia rápidamente. Ideal para personas con poco tiempo.",
        price: 18000,
        duration: "12 horas",
        whatsappMessage: "Hola! Me interesa el Curso Intensivo de Fin de Semana. ¿Cuándo es la próxima fecha?",
        images: [
          "/course-intensive-weekend-training-1.jpg",
          "/course-intensive-weekend-training-2.jpg",
          "/course-intensive-weekend-training-3.jpg",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Categoría hasta 300cc",
    subtitle: "Requisitos para Iniciar:",
    requirements: [
      "Edad: a partir de 18 años",
      "Tener licencia de conducir categoría A1 (150cc) vigente",
      "Experiencia mínima de 6 meses manejando moto",
    ],
    courses: [
      {
        id: 3,
        title: "Curso Avanzado 300cc",
        description:
          "Perfecciona tu técnica de manejo para motocicletas de mayor cilindrada. Incluye manejo en tráfico urbano.",
        price: 22000,
        duration: "10 horas",
        whatsappMessage: "Hola! Me interesa el Curso Avanzado 300cc. ¿Qué documentación necesito?",
        images: [
          "/course-advanced-300cc-training-1.jpg",
          "/course-advanced-300cc-training-2.jpg",
          "/course-advanced-300cc-training-3.jpg",
        ],
      },
    ],
  },
]

interface CourseCardProps {
  course: {
    id: number
    title: string
    description: string
    price: number
    duration: string
    whatsappMessage: string
    images: string[]
  }
}

function CourseCard({ course }: CourseCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % course.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + course.images.length) % course.images.length)
  }

  const handleWhatsAppClick = () => {
    const phoneNumber = "5491112345678" // This will be configurable from admin panel
    const encodedMessage = encodeURIComponent(course.whatsappMessage)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image Carousel */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={course.images[currentImageIndex] || "/placeholder.svg"}
          alt={`${course.title} - Imagen ${currentImageIndex + 1}`}
          fill
          className="object-cover transition-transform duration-300 hover:scale-105"
        />

        {/* Navigation arrows - only show if more than 1 image */}
        {course.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 rounded-full transition-colors"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 rounded-full transition-colors"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Image indicators */}
        {course.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
            {course.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentImageIndex ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`Ver imagen ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold text-balance">{course.title}</CardTitle>
          <Badge variant="secondary" className="ml-2 shrink-0">
            ${course.price.toLocaleString()}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground text-sm mb-4 text-pretty leading-relaxed">{course.description}</p>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Duración: {course.duration}</span>

          <Button onClick={handleWhatsAppClick} size="sm" className="bg-green-500 hover:bg-green-600 text-white">
            <MessageCircle className="h-4 w-4 mr-2" />
            Más info
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function CoursesSection() {
  return (
    <section id="servicios" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Nuestros Cursos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Ofrecemos cursos especializados para diferentes categorías de motocicletas
          </p>
        </div>

        <div className="space-y-16">
          {courseCategories.map((category) => (
            <div key={category.id} className="space-y-8">
              {/* Category Header */}
              <div className="text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{category.title}</h3>
                <h4 className="text-lg font-semibold text-primary mb-4">{category.subtitle}</h4>

                {/* Requirements List */}
                <div className="max-w-2xl mx-auto">
                  <ul className="text-left space-y-2">
                    {category.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                        <span className="text-muted-foreground text-pretty">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Course Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-card rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-4">¿No encontraste el curso que buscas?</h3>
            <p className="text-muted-foreground mb-6 text-pretty">
              Contáctanos y te ayudaremos a encontrar el curso perfecto para tus necesidades
            </p>
            <Button
              onClick={() => {
                const phoneNumber = "5491112345678"
                const message = "Hola! Me gustaría recibir información sobre los cursos disponibles."
                const encodedMessage = encodeURIComponent(message)
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
                window.open(whatsappUrl, "_blank")
              }}
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Consultar por WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
