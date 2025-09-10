import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const activities = [
  {
    id: 1,
    action: "Nuevo estudiante registrado",
    user: "Juan Pérez",
    time: "Hace 2 horas",
    type: "success",
  },
  {
    id: 2,
    action: "Curso actualizado",
    user: "Admin",
    time: "Hace 4 horas",
    type: "info",
  },
  {
    id: 3,
    action: "Nueva consulta recibida",
    user: "María García",
    time: "Hace 6 horas",
    type: "warning",
  },
  {
    id: 4,
    action: "Usuario creado",
    user: "Admin",
    time: "Hace 1 día",
    type: "success",
  },
]

export default function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium">{activity.action}</p>
                <p className="text-xs text-muted-foreground">por {activity.user}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    activity.type === "success" ? "default" : activity.type === "warning" ? "secondary" : "outline"
                  }
                >
                  {activity.type}
                </Badge>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
