import AdminLayout from "@/components/admin/admin-layout"
import UsersManager from "@/components/admin/users-manager"

export default function AdminUsers() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Gestión de Usuarios</h1>
            <p className="text-muted-foreground">Administra usuarios y roles</p>
          </div>
        </div>

        <UsersManager />
      </div>
    </AdminLayout>
  )
}
