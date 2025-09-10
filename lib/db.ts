// Mock database connection - in production, use a real database like PostgreSQL
// This simulates the database operations for the content management system

export interface User {
  id: number
  username: string
  email: string
  password_hash: string
  role: "admin" | "editor" | "user"
  created_at: string
  updated_at: string
}

export interface CourseCategory {
  id: number
  title: string
  subtitle: string
  requirements: string
  display_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Course {
  id: number
  category_id: number
  title: string
  description: string
  price: number
  duration_hours: number
  whatsapp_message: string
  display_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface SiteSetting {
  id: number
  setting_key: string
  setting_value: string
  setting_type: "text" | "image" | "color" | "json"
  updated_at: string
}

export interface ContactSubmission {
  id: number
  name: string
  email: string
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

// Mock data storage (in production, this would be database queries)
const mockUsers: User[] = [
  {
    id: 1,
    username: "admin",
    email: "admin@motoscuela.com",
    password_hash: "hashed_admin_password",
    role: "admin",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

const mockCategories: CourseCategory[] = [
  {
    id: 1,
    title: "Categoría hasta 150cc",
    subtitle: "Requisitos para Iniciar:",
    requirements: "Edad: a partir de 17 años (con autorización de padres o tutores)\nManejar actualmente bicicleta",
    display_order: 1,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    title: "Categoría hasta 300cc",
    subtitle: "Requisitos para Iniciar:",
    requirements:
      "Edad: a partir de 18 años\nTener licencia de conducir categoría A1 (150cc) vigente\nExperiencia mínima de 6 meses manejando moto",
    display_order: 2,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

const mockCourses: Course[] = [
  {
    id: 1,
    category_id: 1,
    title: "Curso Básico de Manejo",
    description:
      "Aprende las bases del manejo seguro de motocicletas hasta 150cc. Incluye teoría y práctica en circuito cerrado.",
    price: 15000,
    duration_hours: 8,
    whatsapp_message: "Hola! Me interesa el Curso Básico de Manejo. ¿Podrían darme más información?",
    display_order: 1,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    category_id: 1,
    title: "Curso Intensivo Fin de Semana",
    description:
      "Curso completo en formato intensivo para obtener tu licencia rápidamente. Ideal para personas con poco tiempo.",
    price: 18000,
    duration_hours: 12,
    whatsapp_message: "Hola! Me interesa el Curso Intensivo de Fin de Semana. ¿Cuándo es la próxima fecha?",
    display_order: 2,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 3,
    category_id: 2,
    title: "Curso Avanzado 300cc",
    description:
      "Perfecciona tu técnica de manejo para motocicletas de mayor cilindrada. Incluye manejo en tráfico urbano.",
    price: 22000,
    duration_hours: 10,
    whatsapp_message: "Hola! Me interesa el Curso Avanzado 300cc. ¿Qué documentación necesito?",
    display_order: 1,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

const mockSettings: SiteSetting[] = [
  {
    id: 1,
    setting_key: "site_title",
    setting_value: "Escuela de Manejo de Motos",
    setting_type: "text",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    setting_key: "primary_color",
    setting_value: "#164e63",
    setting_type: "color",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 3,
    setting_key: "secondary_color",
    setting_value: "#f97316",
    setting_type: "color",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 4,
    setting_key: "phone",
    setting_value: "+54 11 1234-5678",
    setting_type: "text",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 5,
    setting_key: "email",
    setting_value: "info@motoscuela.com",
    setting_type: "text",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: 6,
    setting_key: "whatsapp_number",
    setting_value: "+5491112345678",
    setting_type: "text",
    updated_at: "2024-01-01T00:00:00Z",
  },
]

const mockContactSubmissions: ContactSubmission[] = []

// Database operations
export const db = {
  // Users
  users: {
    findAll: () => Promise.resolve(mockUsers),
    findById: (id: number) => Promise.resolve(mockUsers.find((u) => u.id === id)),
    findByUsername: (username: string) => Promise.resolve(mockUsers.find((u) => u.username === username)),
    create: (user: Omit<User, "id" | "created_at" | "updated_at">) => {
      const newUser: User = {
        ...user,
        id: Math.max(...mockUsers.map((u) => u.id)) + 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      mockUsers.push(newUser)
      return Promise.resolve(newUser)
    },
    update: (id: number, updates: Partial<User>) => {
      const index = mockUsers.findIndex((u) => u.id === id)
      if (index !== -1) {
        mockUsers[index] = { ...mockUsers[index], ...updates, updated_at: new Date().toISOString() }
        return Promise.resolve(mockUsers[index])
      }
      return Promise.resolve(null)
    },
    delete: (id: number) => {
      const index = mockUsers.findIndex((u) => u.id === id)
      if (index !== -1) {
        mockUsers.splice(index, 1)
        return Promise.resolve(true)
      }
      return Promise.resolve(false)
    },
  },

  // Course Categories
  categories: {
    findAll: () => Promise.resolve(mockCategories),
    findById: (id: number) => Promise.resolve(mockCategories.find((c) => c.id === id)),
    create: (category: Omit<CourseCategory, "id" | "created_at" | "updated_at">) => {
      const newCategory: CourseCategory = {
        ...category,
        id: Math.max(...mockCategories.map((c) => c.id)) + 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      mockCategories.push(newCategory)
      return Promise.resolve(newCategory)
    },
    update: (id: number, updates: Partial<CourseCategory>) => {
      const index = mockCategories.findIndex((c) => c.id === id)
      if (index !== -1) {
        mockCategories[index] = { ...mockCategories[index], ...updates, updated_at: new Date().toISOString() }
        return Promise.resolve(mockCategories[index])
      }
      return Promise.resolve(null)
    },
    delete: (id: number) => {
      const index = mockCategories.findIndex((c) => c.id === id)
      if (index !== -1) {
        mockCategories.splice(index, 1)
        return Promise.resolve(true)
      }
      return Promise.resolve(false)
    },
  },

  // Courses
  courses: {
    findAll: () => Promise.resolve(mockCourses),
    findById: (id: number) => Promise.resolve(mockCourses.find((c) => c.id === id)),
    findByCategory: (categoryId: number) => Promise.resolve(mockCourses.filter((c) => c.category_id === categoryId)),
    create: (course: Omit<Course, "id" | "created_at" | "updated_at">) => {
      const newCourse: Course = {
        ...course,
        id: Math.max(...mockCourses.map((c) => c.id)) + 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      mockCourses.push(newCourse)
      return Promise.resolve(newCourse)
    },
    update: (id: number, updates: Partial<Course>) => {
      const index = mockCourses.findIndex((c) => c.id === id)
      if (index !== -1) {
        mockCourses[index] = { ...mockCourses[index], ...updates, updated_at: new Date().toISOString() }
        return Promise.resolve(mockCourses[index])
      }
      return Promise.resolve(null)
    },
    delete: (id: number) => {
      const index = mockCourses.findIndex((c) => c.id === id)
      if (index !== -1) {
        mockCourses.splice(index, 1)
        return Promise.resolve(true)
      }
      return Promise.resolve(false)
    },
  },

  // Site Settings
  settings: {
    findAll: () => Promise.resolve(mockSettings),
    findByKey: (key: string) => Promise.resolve(mockSettings.find((s) => s.setting_key === key)),
    upsert: (key: string, value: string, type: SiteSetting["setting_type"] = "text") => {
      const index = mockSettings.findIndex((s) => s.setting_key === key)
      if (index !== -1) {
        mockSettings[index] = { ...mockSettings[index], setting_value: value, updated_at: new Date().toISOString() }
        return Promise.resolve(mockSettings[index])
      } else {
        const newSetting: SiteSetting = {
          id: Math.max(...mockSettings.map((s) => s.id)) + 1,
          setting_key: key,
          setting_value: value,
          setting_type: type,
          updated_at: new Date().toISOString(),
        }
        mockSettings.push(newSetting)
        return Promise.resolve(newSetting)
      }
    },
  },

  // Contact Submissions
  contactSubmissions: {
    findAll: () => Promise.resolve(mockContactSubmissions),
    create: (submission: Omit<ContactSubmission, "id" | "created_at">) => {
      const newSubmission: ContactSubmission = {
        ...submission,
        id: Math.max(0, ...mockContactSubmissions.map((s) => s.id)) + 1,
        created_at: new Date().toISOString(),
      }
      mockContactSubmissions.push(newSubmission)
      return Promise.resolve(newSubmission)
    },
    markAsRead: (id: number) => {
      const index = mockContactSubmissions.findIndex((s) => s.id === id)
      if (index !== -1) {
        mockContactSubmissions[index].is_read = true
        return Promise.resolve(mockContactSubmissions[index])
      }
      return Promise.resolve(null)
    },
  },
}
