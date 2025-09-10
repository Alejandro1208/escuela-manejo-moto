import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="quienes-somos" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">¿Quiénes Somos?</h2>
            <div className="prose prose-lg text-muted-foreground">
              <p className="text-pretty leading-relaxed">
                Un equipo en constante crecimiento, con el objetivo muy claro de fortalecer la convivencia y seguridad
                en la vía pública. Somos una Academia habilitada Por El Gobierno De la Ciudad de Bs As. Nuestro trabajo
                está orientado hacia quienes desean conducir una motocicleta con consciencia y de forma segura.
              </p>
              <p className="text-pretty leading-relaxed mt-4">
                Trabajamos con particulares y tenemos servicios orientados para empresas. Que la buena formación sea el
                camino para que puedas tener una independencia a la hora de moverte y que esa movilidad la puedas
                disfrutar sin lamentar incidentes.
              </p>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/motorcycle-driving-school-team-and-students.jpg"
              alt="Equipo de la escuela de manejo"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
