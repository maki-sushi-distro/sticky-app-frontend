import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Header } from '../components/header/Header'
import helloKitty from '@/assets/characters/hello-kitty.svg'
import cinnamoroll from '@/assets/characters/cinnamoroll.svg'
import kuromi from '@/assets/characters/kuromi.svg'

export type StickyNote = {
  header: string;
  description: string;
}

type SectionItem = {
  id: string;
  title: string;
  icon: string;
  alt: string;
}

const sections: SectionItem[] = [
  { id: 'home', title: 'Home', icon: helloKitty, alt: 'Hello Kitty' },
  { id: 'about', title: 'About', icon: cinnamoroll, alt: 'Cinnamoroll' },
  { id: 'features', title: 'Features', icon: kuromi, alt: 'Kuromi' },
]

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [activeId, setActiveId] = useState<string>('home')
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { threshold: 0.35 },
    )

    for (const section of sections) {
      const el = sectionRefs.current[section.id]
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <main className="px-4 pb-16">
      <Header />
      <div className="mx-auto mt-6 flex max-w-4xl flex-col gap-8">
        {sections.map((section) => {
          const isActive = activeId === section.id
          return (
            <section
              key={section.id}
              id={section.id}
              ref={(el) => {
                sectionRefs.current[section.id] = el
              }}
              className={`group flex min-h-[calc(100vh-8rem)] scroll-mt-6 flex-col items-center justify-center gap-4 rounded-3xl border p-8 transition-all duration-700 ease-in-out ${
                isActive
                  ? 'scale-100 border-white/75 bg-white/25 opacity-100 shadow-2xl shadow-rose-200/30 backdrop-blur-xl'
                  : 'scale-95 border-white/40 bg-white/10 opacity-65 shadow-lg shadow-black/5 backdrop-blur-sm'
              } hover:scale-[1.01] hover:border-white/85 hover:bg-white/30`}
            >
              <img
                src={section.icon}
                alt={section.alt}
                className={`h-24 w-24 object-contain transition-all duration-700 ease-out group-hover:-translate-y-1 group-hover:scale-110 ${
                  isActive ? 'translate-y-0 scale-100' : 'translate-y-2 scale-90'
                }`}
              />
              <h2 className="font-cursive text-4xl text-rose-500 transition-transform duration-700 ease-out group-hover:scale-105">
                {section.title}
              </h2>
            </section>
          )
        })}
      </div>
    </main>
  )
}