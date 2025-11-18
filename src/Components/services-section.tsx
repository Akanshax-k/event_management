"use client"
import { cn } from "@/lib/utils"
import { useState } from "react"

type Service = {
  title: string
  description: string
  images?: { src: string; alt: string }[]
  featured?: boolean
}

const services: Service[] = [
  {
    title: "Event Planning & Management",
    description: "End-to-end planning for weddings, parties, and corporate events — from concept to coordination.",
    images: [
      { src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=200&h=200&q=60", alt: "Event plan" },
      { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=200&h=200&q=60", alt: "Wedding decor" },
      { src: "https://images.unsplash.com/photo-1511578314322-35dd22f4757a?auto=format&fit=crop&w=200&h=200&q=60", alt: "Conference stage" },
    ],
    featured: true,
  },
  {
    title: "Venue Selection",
    description: "Find the perfect venue that matches your theme, budget, and guest list.",
    images: [
      { src: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=200&h=200&q=60", alt: "Ballroom" },
      { src: "https://images.unsplash.com/photo-1520975954732-35dd22f4757a?auto=format&fit=crop&w=200&h=200&q=60", alt: "Outdoor venue" },
      { src: "https://images.unsplash.com/photo-1531053270060-89704e7b95f0?auto=format&fit=crop&w=200&h=200&q=60", alt: "Banquet hall" },
    ],
  },
  {
    title: "Vendor Coordination",
    description: "Connect with trusted decorators, caterers, photographers, and entertainers — all in one place.",
    images: [
      { src: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=200&h=200&q=60", alt: "Catering" },
      { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=200&h=200&q=60", alt: "Photography" },
      { src: "https://images.unsplash.com/photo-1492683962492-deef21b9dddf?auto=format&fit=crop&w=200&h=200&q=60", alt: "Entertainers" },
    ],
  },
  {
    title: "Theme & Decor Design",
    description: "Customized decor, lighting, and creative setups to bring your vision to life.",
    images: [
      { src: "https://images.unsplash.com/photo-1508867743401-21ad68d1179a?auto=format&fit=crop&w=200&h=200&q=60", alt: "Lighting" },
      { src: "https://images.unsplash.com/photo-1489805549589-3c5ae55fe47e?auto=format&fit=crop&w=200&h=200&q=60", alt: "Decor props" },
      { src: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=200&h=200&q=60", alt: "Floral" },
    ],
  },
  {
    title: "Entertainment & Performances",
    description: "Live music, DJs, and celebrity appearances to create unforgettable moments.",
    images: [
      { src: "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?auto=format&fit=crop&w=200&h=200&q=60", alt: "Live music" },
      { src: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=200&h=200&q=60", alt: "DJ" },
      { src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=200&h=200&q=60", alt: "Stage performance" },
    ],
  },
  {
    title: "Catering & Hospitality",
    description: "Delicious menus curated by expert chefs, tailored to your theme and taste.",
    images: [
      { src: "https://images.unsplash.com/photo-1543352634-8730d3c74872?auto=format&fit=crop&w=200&h=200&q=60", alt: "Gourmet food" },
      { src: "https://images.unsplash.com/photo-1504754524770-9f4812a4e3fb?auto=format&fit=crop&w=200&h=200&q=60", alt: "Dessert" },
      { src: "https://images.unsplash.com/photo-1541976076758-347942db1970?auto=format&fit=crop&w=200&h=200&q=60", alt: "Beverages" },
    ],
  },
  {
    title: "Photography & Videography",
    description: "Capture every emotion and detail with cinematic coverage.",
    images: [
      { src: "https://images.unsplash.com/photo-1496950866446-3253e1470e8e?auto=format&fit=crop&w=200&h=200&q=60", alt: "Camera" },
      { src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=200&h=200&q=60", alt: "Video" },
      { src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=200&h=200&q=60", alt: "Drone" },
    ],
  },
  {
    title: "Corporate Event Solutions",
    description: "Professional planning for launches, conferences, and brand activations.",
    images: [
      { src: "https://images.unsplash.com/photo-1521737604893-d14cc2859358?auto=format&fit=crop&w=200&h=200&q=60", alt: "Product launch" },
      { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=200&h=200&q=60", alt: "Conference" },
      { src: "https://images.unsplash.com/photo-1503428593586-e1a2ed48a620?auto=format&fit=crop&w=200&h=200&q=60", alt: "Brand booth" },
    ],
  },
  {
    title: "Invitations & Guest Management",
    description: "Invites, RSVP tracking, and a seamless guest experience from start to finish.",
    images: [
      { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=200&h=200&q=60", alt: "Invitation" },
      { src: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=200&h=200&q=60", alt: "Guest list" },
      { src: "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&w=200&h=200&q=60", alt: "QR check-in" },
    ],
  },
  {
    title: "Post-Event Services",
    description: "Clean-up, thank-you management, and event reporting for corporate clients.",
    images: [
      { src: "https://images.unsplash.com/photo-1542744095-291d1f67b221?auto=format&fit=crop&w=200&h=200&q=60", alt: "Cleanup" },
      { src: "https://images.unsplash.com/photo-1551281044-8d8d5a0349a5?auto=format&fit=crop&w=200&h=200&q=60", alt: "Analytics" },
      { src: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=200&h=200&q=60", alt: "Follow up" },
    ],
  },
]

function PhotoMosaic({ images }: { images: Service["images"] }) {
  if (!images?.length) return null
  return (
    <div className="grid grid-cols-3 gap-1" aria-hidden="true">
      {images.slice(0, 3).map((img, i) => (
        <div key={i} className="aspect-square overflow-hidden rounded-[6px] bg-muted">
          <img
            src={img.src || "/placeholder.svg"}
            alt={img.alt}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  )
}

export function ServicesSection() {
  const defaultIndex = Math.max(0, services.findIndex((s) => s.featured))
  const [selected, setSelected] = useState<number>(defaultIndex)

  return (
    <section className="relative isolate bg-black text-white" aria-label="Our services">
      <div className="absolute inset-0 -z-10">
        <img src="/login/signin.jpg" alt="Event background" className="h-full w-full object-cover opacity-50" loading="lazy" />
        
      </div>

      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold md:text-5xl text-white">Our Services</h1>
          <p className="mt-3 max-w-2xl mx-auto text-base text-gray-300">
            End-to-end event solutions curated to deliver memorable experiences.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => {
            const active = selected === idx
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setSelected(idx)}
                className={cn(
                  "text-left rounded-xl border p-6 transition-all duration-300 ease-in-out",
                  "focus-visible:ring-2 hover:scale-[1.02]",
                  active
                    ? "bg-gray-900 border-white shadow-lg"
                    : "bg-black border-gray-700 hover:border-white/60"
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <div className="w-24 shrink-0">
                    <PhotoMosaic images={s.images} />
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-300 leading-relaxed">{s.description}</p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
