import AdminLayout from "@/components/admin/admin-layout"
import CoursesManager from "@/components/admin/courses-manager"

export default function AdminCourses() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Gestión de Cursos</h1>
            <p className="text-muted-foreground">Administra categorías y cursos</p>
          </div>
        </div>

        <CoursesManager />
      </div>
    </AdminLayout>
  )
}
