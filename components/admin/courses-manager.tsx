"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye } from "lucide-react"

// Mock data - will be replaced with API calls
const mockCategories = [
  {
    id: 1,
    title: "Categoría hasta 150cc",
    coursesCount: 2,
    isActive: true,
  },
  {
    id: 2,
    title: "Categoría hasta 300cc",
    coursesCount: 1,
    isActive: true,
  },
]

const mockCourses = [
  {
    id: 1,
    title: "Curso Básico de Manejo",
    category: "Categoría hasta 150cc",
    price: 15000,
    duration: "8 horas",
    isActive: true,
  },
  {
    id: 2,
    title: "Curso Intensivo Fin de Semana",
    category: "Categoría hasta 150cc",
    price: 18000,
    duration: "12 horas",
    isActive: true,
  },
  {
    id: 3,
    title: "Curso Avanzado 300cc",
    category: "Categoría hasta 300cc",
    price: 22000,
    duration: "10 horas",
    isActive: true,
  },
]

export default function CoursesManager() {
  const [activeTab, setActiveTab] = useState<"categories" | "courses">("categories")

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === "categories" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("categories")}
        >
          Categorías
        </Button>
        <Button
          variant={activeTab === "courses" ? "default" : "ghost"}
          size="sm"
          onClick={() => setActiveTab("courses")}
        >
          Cursos
        </Button>
      </div>

      {/* Categories Tab */}
      {activeTab === "categories" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Categorías de Cursos</CardTitle>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Nueva Categoría
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockCategories.map((category) => (
                <div key={category.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">{category.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {category.coursesCount} curso{category.coursesCount !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={category.isActive ? "default" : "secondary"}>
                      {category.isActive ? "Activa" : "Inactiva"}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Courses Tab */}
      {activeTab === "courses" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Cursos</CardTitle>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Curso
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockCourses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">{course.category}</p>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm font-medium">${course.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground">{course.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={course.isActive ? "default" : "secondary"}>
                      {course.isActive ? "Activo" : "Inactivo"}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
