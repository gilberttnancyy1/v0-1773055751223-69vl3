<Thinking>
The user wants me to create a single-page website of any kind. Let me create something visually impressive - a modern portfolio/landing page with a clean design. I'll make it a creative agency or personal portfolio landing page with:

1. A hero section with a bold headline
2. Services/features section
3. Work/portfolio section
4. Testimonials
5. Contact section
6. Footer

I'll use a dark theme with some accent colors, smooth animations, and modern design. Let me make it visually stunning with Tailwind CSS.

Let me create a creative agency landing page with:
- Navigation bar
- Hero section with animated text
- Services section
- Portfolio/work section
- Stats section
- Contact section
- Footer

I'll use a dark background with purple/violet accents to make it look modern and professional.
</Thinking>

```tsx
'use client'

import { useState, useEffect, useRef } from 'react'

const NAV_LINKS = ['Услуги', 'Работы', 'О нас', 'Контакты']

const SERVICES = [
  {
    icon: '✦',
    title: 'Веб-дизайн',
    desc: 'Создаём уникальные интерфейсы, которые захватывают внимание и конвертируют посетителей в клиентов.',
  },
  {
    icon: '⬡',
    title: 'Разработка',
    desc: 'Пишем чистый, масштабируемый код на современных технологиях — быстро и надёжно.',
  },
  {
    icon: '◈',
    title: 'Брендинг',
    desc: 'Формируем визуальную идентичность бренда, которая остаётся в памяти надолго.',
  },
  {
    icon: '⟡',
    title: 'Стратегия',
    desc: 'Разрабатываем цифровую стратегию роста, основанную на данных и реальных инсайтах.',
  },
]

const WORKS = [
  { title: 'Neon Studio', tag: 'Веб-сайт', color: 'from-violet-600 to-fuchsia-600' },
  { title: 'Orbit App', tag: 'Мобильное приложение', color: 'from-cyan-500 to-blue-600' },
  { title: 'Pulse Brand', tag: 'Брендинг', color: 'from-orange-500 to-rose-600' },
  { title: 'Flux Platform', tag: 'Платформа', color: 'from-emerald-500 to-teal-600' },
  { title: 'Aura Shop', tag: 'E-commerce', color: 'from-pink-500 to-rose-500' },
  { title: 'Zenith SaaS', tag: 'SaaS', color: 'from-amber-500 to-yellow-500' },
]

const STATS = [
  { value: '150+', label: 'Проектов' },
  { value: '8 лет', label: 'Опыта' },
  { value: '98%', label: 'Довольных клиентов' },
  { value: '40+', label: 'Наград' },
]

const TESTIMONIALS = [
  {
    name: 'Алексей Морозов',
    role: 'CEO, TechVenture',
    text: 'Команда превзошла все ожидания. Сайт получился невероятным — конверсия выросла на 240% за первый месяц.',
    avatar: 'АМ',
  },
  {
    name: 'Мария Соколова',
    role: 'Founder, Bloom',
    text: 'Профессионализм на высшем уровне. Они поняли нашу идею с первого брифа и воплотили её идеально.',
    avatar: 'МС',
  },
  {
    name: 'Дмитрий Волков',
    role: 'CMO, Nexus',
    text: 'Работать с ними — одно удовольствие. Сроки соблюдены, качество превосходное, поддержка отличная.',
    avatar: 'ДВ',
  },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const heroSection = useInView(0.1)
  const servicesSection = useInView()
  const worksSection = useInView()
  const statsSection = useInView()
  const testimonialsSection = useInView()
  const contactSection = useInView()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 4000)
    return () => clearInterval(t)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="bg-[#080810] text-white min-h-screen font-sans overflow-x-hidden">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-violet-700/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-fuchsia-700/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-cyan-700/10 rounded-full blur-[120px]" />
      </div>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#080810]/80 backdrop-blur-xl border-b border-white/5' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight">
            <span className="text-violet-400">◆</span> VORTEX
          </span>
          <ul className="hidden md:flex gap-8">
            {NAV_LINKS.map(link => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link.toLowerCase())}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => scrollTo('контакты')}
            className="hidden md:block text-sm px-5 py-2 rounded-full bg-violet-600 hover:bg-violet-500 transition-colors duration-200 font-medium"
          >
            Начать проект
          </button>
          <button className="md:hidden text-white/70" onClick={() => setMenuOpen(!menuOpen)}>
            <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#0d0d1a]/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => scrollTo(link.toLowerCase())} className="text-left text-white/70 hover:text-white py-1">
                {link}
              </button>
            ))}
            <button onClick={() => scrollTo('контакты')} className="mt-2 text-sm px-5 py-2.5 rounded-full bg-violet-600 hover:bg-violet-500 transition-colors font-medium w-full">
              Начать проект
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="услуги" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">
        <div ref={heroSection.ref} className={`transition-all duration-1000 ${heroSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium mb-8 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Цифровое агентство нового поколения
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-6 max-w-5xl">
            Мы создаём{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              цифровые
            </span>
            <br />
            продукты будущего
          </h1>
          <p className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Дизайн, разработка и стратегия — всё в одном месте. Превращаем идеи в продукты, которые меняют рынок.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo('работы')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 font-semibold text-sm transition-all duration-200 shadow-lg shadow-violet-900/40 hover:shadow-violet-700/50 hover:scale-105"
            >
              Смотреть работы →
            </button>
            <button
              onClick={() => scrollTo('контакты')}
              className="px-8 py-4 rounded-full border border-white/10 hover:border-white/30 text-white/70 hover:text-white font-semibold text-sm transition-all duration-200 hover:bg-white/5"
            >
              Обсудить проект
            </button>
          </div>
        </div>

        {/* Floating cards */}
        <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4 text-left animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="text-xs text-white/40 mb-1">Проект запущен</div>
          <div className="text-sm font-semibold">Orbit App ✓</div>
          <div className="text-xs text-emerald-400 mt-1">+240% конверсия</div>
        </div>
        <div className="hidden lg:block absolute right-8 top-1/3 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4 text-left animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
          <div className="text-xs text-white/40 mb-1">Новый клиент</div>
          <div className="text-sm font-semibold">Nexus Platform</div>
          <div className="text-xs text-violet-400 mt-1">Старт через 2 дня</div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Скролл</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </section>

      {/* SERVICES */}
      <section id="услуги-section" className="py-32 px-6 max-w-7xl mx-auto">
        <div ref={servicesSection.ref} className={`transition-all duration-700 ${servicesSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-center mb-16">
            <p className="text-violet-400 text-sm font-medium tracking-widest uppercase mb-3">Что мы делаем</p>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight">Наши услуги</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <div
                key={s.title}
                className="group relative bg-white/[0.03] border border-white/8 rounded-3xl p-7 