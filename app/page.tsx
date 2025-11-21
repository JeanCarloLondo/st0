"use client"

import type React from "react"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Heart, Moon, Sun, Flame, Droplets, Wind, ArrowDown } from "lucide-react"
import { MusicPlayer } from "@/components/music-player"
import { Button } from "@/components/ui/button"

export default function DeclarationPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8])

  return (
    <main
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-background text-foreground selection:bg-primary/30"
    >
      <MusicPlayer />

      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(138,0,0,0.05),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full opacity-50" />
      </div>

      {/* Hero Section */}
      <section className="relative flex h-screen w-full flex-col items-center justify-center px-4 text-center">
        <motion.div style={{ opacity, scale }} className="z-10 flex flex-col items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm uppercase tracking-widest text-white/70 backdrop-blur-sm">
              Para Cata
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-serif text-6xl font-medium tracking-tight text-white sm:text-8xl md:text-9xl"
          >
            Mi Eterna <br />
            <span className="text-primary italic">Promesa</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="max-w-md text-lg text-white/60 font-light leading-relaxed"
          >
            Desde que apareciste, Mi mundo tiene otro color, mi vida tiene un nuevo propósito.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/30"
        >
          <ArrowDown className="h-6 w-6" />
        </motion.div>
      </section>

      {/* Poem Sections */}
      <div className="relative z-10 flex flex-col items-center gap-32 pb-32 px-6 md:px-0">
        {/* Section 1: The Arrival */}
        <PoemSection
          icon={<Wind className="h-6 w-6 text-primary" />}
          title="El Comienzo"
          text="No fue casualidad, fue destino. Tu presencia transformó mi realidad en algo extraordinario, llenando de significado cada instante."
          highlight="Eres la musa que da vida a mis sueños, la razón por la que cada amanecer tiene sentido."
          image="/ecf5069b-xlarge.jpeg"
          align="left"
        />

        {/* Section 2: Healing */}
        <PoemSection
          icon={<Heart className="h-6 w-6 text-primary" />}
          title="Unión Profunda"
          text="En cada cicatriz y en cada sombra, encuentro la belleza de tu alma. No vengo a cambiarte, sino a amarte en tu totalidad, con cada matiz que te hace única e irrepetible."
          highlight="Complementas mi existencia de una forma solemne, llenando vacíos que no sabía que tenía."
          image="/fu.jpg"
          align="right"
        />

        {/* Section 3: Contrasts */}
        <div className="w-full max-w-4xl py-20">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <ContrastCard
              icon={<Flame className="h-8 w-8 text-orange-500" />}
              title="Pasión"
              text="Tu fuego enciende mi alma y me da vida."
            />
            <ContrastCard
              icon={<Droplets className="h-8 w-8 text-blue-500" />}
              title="Calma"
              text="Tu serenidad es el refugio donde quiero descansar."
            />
            <ContrastCard
              icon={<Sun className="h-8 w-8 text-yellow-500" />}
              title="Luz"
              text="Tu mirada ilumina hasta mis días más oscuros."
            />
            <ContrastCard
              icon={<Moon className="h-8 w-8 text-slate-400" />}
              title="Misterio"
              text="En tus profundidades encuentro mi paz."
            />
          </div>
          <p className="mt-12 text-center font-serif text-2xl italic text-white/80">
            "Somos el equilibrio perfecto entre el caos y la calma, entrelazados como un nudo eterno."
          </p>
        </div>

        {/* Section 4: Physical & Eternal */}
        <PoemSection
          icon={<Moon className="h-6 w-6 text-blue-300" />}
          title="Tu Esencia"
          text="Adoro cada detalle de ti: la luz de tu piel que rivaliza con la luna, y esos ojos azules donde podría perderme para siempre. Eres la obra de arte que nunca me cansaré de admirar."
          highlight="Te elijo a ti, con tus luces y tus sombras, hoy y siempre."
          image="/fo.jpeg"
          align="left"
        />

        {/* Final Promise */}
        <section className="relative mt-20 flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center text-center">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="font-serif text-4xl md:text-6xl text-white">Nuestro Destino</h2>
            <p className="mx-auto max-w-xl text-lg text-white/60">
              Que el tiempo sea testigo de este amor inquebrantable. No importa lo que venga, mi lugar está a tu lado,
              cuidándonos mutuamente hasta el final de los tiempos.
            </p>

            <div className="pt-8">
              <Button size="lg" className="rounded-full bg-white px-8 text-black hover:bg-white/90">
                Eres mi Todo, Cata
              </Button>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  )
}

function PoemSection({
  icon,
  title,
  text,
  highlight,
  image,
  align = "left",
}: {
  icon: React.ReactNode
  title: string
  text: string
  highlight?: string
  image: string
  align?: "left" | "right"
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`flex w-full max-w-6xl flex-col gap-12 md:flex-row ${align === "right" ? "md:flex-row-reverse" : ""} items-center`}
    >
      <div className="flex-1 space-y-6">
        <div className="flex items-center gap-3 text-primary/80">
          {icon}
          <span className="text-sm font-medium uppercase tracking-widest">{title}</span>
        </div>
        <p className="text-xl leading-relaxed text-white/80 md:text-2xl">{text}</p>
        {highlight && (
          <div className="border-l-2 border-primary pl-6">
            <p className="font-serif text-2xl italic text-white md:text-3xl">{highlight}</p>
          </div>
        )}
      </div>

      <div className="relative aspect-[3/4] w-full max-w-md flex-1 overflow-hidden rounded-sm bg-neutral-900">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="h-full w-full object-cover opacity-80 transition-transform duration-700 hover:scale-105"
        />
      </div>
    </motion.div>
  )
}

function ContrastCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/5 p-8 transition-colors hover:bg-white/10"
    >
      <div className="mb-4 opacity-70 transition-opacity group-hover:opacity-100">{icon}</div>
      <h3 className="mb-2 font-serif text-xl text-white">{title}</h3>
      <p className="text-white/60">{text}</p>
    </motion.div>
  )
}
