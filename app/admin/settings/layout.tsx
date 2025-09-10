import type React from "react"
import AuthGuard from "@/components/admin/auth-guard"
import { AuthProvider } from "@/hooks/use-auth"

export default function AdminSettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <AuthGuard requiredRole="admin">{children}</AuthGuard>
    </AuthProvider>
  )
}
