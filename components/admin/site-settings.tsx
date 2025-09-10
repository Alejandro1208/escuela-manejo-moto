"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Save } from "lucide-react"

export default function SiteSettings() {
  const [settings, setSettings] = useState({
    siteTitle: "Escuela de Manejo de Motos",
    siteDescription: "Academia habilitada por el Gobierno de la Ciudad de Buenos Aires",
    primaryColor: "#164e63",
    secondaryColor: "#f97316",
    phone: "+54 11 1234-5678",
    email: "info@motoscuela.com",
    address: "Av. Corrientes 1234, CABA, Argentina",
    whatsappNumber: "+5491112345678",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168!2d-58.3815591!3d-34.6037389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzEzLjUiUyA1OMKwMjInNTYuMCJX!5e0!3m2!1sen!2sar!4v1234567890",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSave = () => {
    // Save settings logic
    console.log("Saving settings:", settings)
  }

  return (
    <div className="space-y-6">
      {/* Site Identity */}
      <Card>
        <CardHeader>
          <CardTitle>Identidad del Sitio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="siteTitle">Título del Sitio</Label>
              <Input id="siteTitle" name="siteTitle" value={settings.siteTitle} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="siteDescription">Descripción</Label>
              <Input
                id="siteDescription"
                name="siteDescription"
                value={settings.siteDescription}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="primaryColor">Color Primario</Label>
              <div className="flex gap-2">
                <Input
                  id="primaryColor"
                  name="primaryColor"
                  type="color"
                  value={settings.primaryColor}
                  onChange={handleChange}
                  className="w-16 h-10 p-1"
                />
                <Input value={settings.primaryColor} onChange={handleChange} name="primaryColor" className="flex-1" />
              </div>
            </div>
            <div>
              <Label htmlFor="secondaryColor">Color Secundario</Label>
              <div className="flex gap-2">
                <Input
                  id="secondaryColor"
                  name="secondaryColor"
                  type="color"
                  value={settings.secondaryColor}
                  onChange={handleChange}
                  className="w-16 h-10 p-1"
                />
                <Input
                  value={settings.secondaryColor}
                  onChange={handleChange}
                  name="secondaryColor"
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          <div>
            <Label>Logo del Sitio</Label>
            <div className="mt-2 flex items-center gap-4">
              <div className="w-32 h-16 bg-muted rounded-lg flex items-center justify-center">
                <span className="text-sm text-muted-foreground">Logo Actual</span>
              </div>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Subir Nuevo Logo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Información de Contacto</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" name="phone" value={settings.phone} onChange={handleChange} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" value={settings.email} onChange={handleChange} />
            </div>
          </div>

          <div>
            <Label htmlFor="address">Dirección</Label>
            <Input id="address" name="address" value={settings.address} onChange={handleChange} />
          </div>

          <div>
            <Label htmlFor="whatsappNumber">Número de WhatsApp</Label>
            <Input id="whatsappNumber" name="whatsappNumber" value={settings.whatsappNumber} onChange={handleChange} />
          </div>

          <div>
            <Label htmlFor="googleMapsEmbed">Google Maps Embed URL</Label>
            <Textarea
              id="googleMapsEmbed"
              name="googleMapsEmbed"
              value={settings.googleMapsEmbed}
              onChange={handleChange}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          <Save className="h-4 w-4 mr-2" />
          Guardar Configuración
        </Button>
      </div>
    </div>
  )
}
