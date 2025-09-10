import AdminLayout from "@/components/admin/admin-layout"
import SiteSettings from "@/components/admin/site-settings"

export default function AdminSettings() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Configuración del Sitio</h1>
          <p className="text-muted-foreground">Personaliza la identidad y configuración del sitio</p>
        </div>

        <SiteSettings />
      </div>
    </AdminLayout>
  )
}
