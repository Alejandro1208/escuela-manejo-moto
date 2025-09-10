"use client"

import { MessageCircle, Instagram, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FloatingButtons() {
  const socialLinks = [
    {
      name: "TikTok",
      url: "https://tiktok.com/@motoscuela",
      icon: "🎵", // TikTok icon placeholder
      color: "bg-black hover:bg-black/90",
    },
    {
      name: "Instagram",
      url: "https://instagram.com/motoscuela",
      icon: <Instagram className="h-5 w-5" />,
      color: "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600",
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@motoscuela",
      icon: <Youtube className="h-5 w-5" />,
      color: "bg-red-600 hover:bg-red-700",
    },
  ]

  return (
    <>
      {/* Social Media Buttons - Right Side */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {socialLinks.map((social) => (
          <Button
            key={social.name}
            asChild
            size="sm"
            className={`w-12 h-12 rounded-full shadow-lg ${social.color} text-white border-0`}
          >
            <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`Seguinos en ${social.name}`}>
              {social.icon}
            </a>
          </Button>
        ))}
      </div>

      {/* WhatsApp Button - Bottom Right */}
      <Button
        asChild
        size="lg"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg bg-green-500 hover:bg-green-600 text-white border-0"
      >
        <a
          href="https://wa.me/5491112345678"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </Button>
    </>
  )
}
