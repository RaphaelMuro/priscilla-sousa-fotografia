import { useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Clock,
  X,
} from 'lucide-react'
import { ZoomParallax } from '@/components/ui/zoom-parallax'
import { cn } from '@/lib/utils'
import {
  contato,
  depoimentos,
  ensaios,
  etapas,
  galeria,
  parallaxImages,
} from '@/data'

const ease = [0.22, 1, 0.36, 1] as const
const ano = new Date().getFullYear()
let lenis: Lenis | null = null

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  )
}

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -40, duration: 1.6 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

const links = [
  ['ensaios', 'Ensaios'],
  ['sobre', 'Sobre'],
  ['experiencia', 'Experiência'],
  ['depoimentos', 'Depoimentos'],
  ['contato', 'Contato'],
] as const

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollTo(id)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-700',
        scrolled || open
          ? 'bg-ivory/95 py-3 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md'
          : 'py-6',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
        <button onClick={() => go('topo')} aria-label="Priscilla Sousa Fotografia, voltar ao início">
          <img
            src="fotos/logo.png"
            alt="Priscilla Sousa Fotografia"
            className={cn('w-auto transition-all duration-700', scrolled ? 'h-10' : 'h-12 md:h-14')}
          />
        </button>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Seções">
          {links.map(([id, label]) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="group relative font-sans font-normal text-[0.95rem] lg:text-[1.05rem] tracking-wide text-ink transition-colors hover:text-clay"
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-sand transition-transform duration-500 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        <button
          className="grid size-11 place-items-center md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X className="size-5" strokeWidth={1.25} /> : <Menu className="size-5" strokeWidth={1.25} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden md:hidden"
            aria-label="Seções"
          >
            <div className="flex flex-col gap-1 px-5 pb-6 pt-4">
              {links.map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => go(id)}
                  className="py-2 text-left font-serif text-3xl font-normal italic text-ink"
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const ySmall = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])

  return (
    <section id="topo" ref={ref} className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-5 pb-16 pt-32 md:px-10 lg:grid-cols-12 lg:gap-6 lg:pt-28">
        <div className="lg:col-span-6 lg:pr-6">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            Fotografia de afeto · Divinópolis, MG
          </motion.p>

          <h1 className="mt-6 font-serif text-[clamp(3.1rem,7.4vw,6.8rem)] font-normal leading-[0.92] tracking-[-0.01em] text-ink">
            {['Para eternizar', 'o que se sente.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={cn('block', i === 1 && 'italic text-clay')}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.4, ease, delay: 0.45 + i * 0.15 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-md text-[1.05rem] lg:max-w-lg lg:text-[1.2rem] leading-relaxed text-mute"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 1 }}
          >
            Gestantes, partos, famílias e crianças. Fotografias feitas com calma e carinho, para
            vocês reviverem daqui a muitos anos.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-6"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 1.15 }}
          >
            <a
              href={contato.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm tracking-wide text-ivory transition-colors duration-500 hover:bg-clay"
            >
              Agendar um ensaio
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
            </a>
            <button
              onClick={() => scrollTo('historias')}
              className="group inline-flex items-center gap-2 text-sm tracking-wide text-ink hover:text-clay"
            >
              Ver o trabalho
              <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-1" strokeWidth={1.25} />
            </button>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div
            className="relative ml-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.8, ease, delay: 0.2 }}
          >
            <motion.img
              src="fotos/f01.jpg"
              alt="Mãos dadas de um casal contra a luz do pôr do sol"
              style={{ y }}
              initial={{ scale: 1.18 }}
              animate={{ scale: 1.08 }}
              transition={{ duration: 2.6, ease }}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          <motion.div
            style={{ y: ySmall }}
            className="absolute -bottom-6 left-0 w-[38%] max-w-[210px] border-[6px] border-ivory shadow-[0_30px_60px_-30px_rgba(42,37,34,0.35)] sm:left-4 lg:-left-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease, delay: 1.2 }}
          >
            <img
              src="fotos/f02.jpg"
              alt="Recém-nascido nos primeiros segundos de vida, em preto e branco"
              className="aspect-[3/4] w-full object-cover"
            />
          </motion.div>

          <motion.p
            className="absolute right-0 top-full mt-4 hidden font-serif text-sm italic text-mute lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
          >
            “a espera, a chegada, o primeiro abraço”
          </motion.p>
        </div>
      </div>
    </section>
  )
}

function Historias() {
  return (
    <section id="historias" aria-label="Histórias fotografadas">
      <div className="mx-auto max-w-3xl px-5 pb-10 pt-28 text-center md:pt-40">
        <Reveal>
          <p className="eyebrow">Histórias</p>
          <h2 className="mt-5 font-serif text-[clamp(2.2rem,5vw,4rem)] font-normal leading-[1.02]">
            Cada ensaio guarda <em className="text-clay">uma pequena história.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-mute">Role devagar.</p>
        </Reveal>
      </div>

      <div className="parallax-soft">
        <ZoomParallax images={parallaxImages} />
      </div>

      <div className="mx-auto max-w-4xl px-5 py-28 text-center md:py-40">
        <Reveal>
          <p className="font-serif text-[clamp(1.7rem,3.6vw,3rem)] font-normal italic leading-[1.2] text-ink">
            “Poder compartilhar com as pessoas os momentos mais importantes de suas vidas, e ainda
            contar essas histórias, é muito gratificante.”
          </p>
          <p className="eyebrow mt-8">Priscilla Sousa</p>
        </Reveal>
      </div>
    </section>
  )
}

function Ensaios() {
  const [ativo, setAtivo] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    if (!mq.matches) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setAtivo(Number((en.target.parentElement as HTMLElement).dataset.i))
        })
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    document.querySelectorAll('.ensaio-item > button').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="ensaios" className="border-t border-line bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <div>
            <p className="eyebrow">Ensaios</p>
            <h2 className="mt-5 max-w-xl font-serif text-[clamp(2.2rem,5vw,4rem)] font-normal leading-[1.02]">
              Do primeiro ultrassom <em className="text-clay">ao primeiro aninho.</em>
            </h2>
          </div>
          <p className="max-w-sm text-mute">
            Acompanho famílias em todas as fases. Role a página ou passe o cursor sobre cada
            ensaio para ver um pouco dele.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="hidden lg:col-span-5 lg:block">
            <div
              className="sticky w-full overflow-hidden bg-linen"
              style={{
                height: 'min(70vh, 640px)',
                top: 'calc(50vh - min(35vh, 320px) + 2.25rem)',
              }}
            >
              {ensaios.map((e, i) => (
                <img
                  key={e.nome}
                  src={e.img}
                  alt={i === ativo ? e.alt : ''}
                  aria-hidden={i !== ativo}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)]',
                    i === ativo ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0',
                  )}
                />
              ))}
              <span className="absolute bottom-4 left-4 rounded-full bg-ivory/90 px-3 py-1 font-sans font-medium text-xs tracking-[0.2em] text-ink backdrop-blur">
                {String(ativo + 1).padStart(2, '0')} / {String(ensaios.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <ul className="lg:col-span-7 lg:pb-[34vh] lg:pt-[14vh]">
            {ensaios.map((e, i) => {
              const on = i === ativo
              return (
                <li key={e.nome} data-i={i} className="ensaio-item border-b border-line first:border-t">
                  <button
                    onMouseEnter={() => setAtivo(i)}
                    onFocus={() => setAtivo(i)}
                    onClick={() => setAtivo(i)}
                    aria-expanded={on}
                    className="group flex w-full items-baseline gap-5 py-6 text-left md:gap-8 md:py-7 lg:py-9"
                  >
                    <span className={cn('font-sans font-medium text-xs tracking-[0.2em] transition-colors duration-500', on ? 'text-clay' : 'text-mute')}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        'font-serif text-[clamp(1.8rem,3.4vw,2.9rem)] font-normal leading-none transition-all duration-700',
                        on ? 'translate-x-2 italic text-ink' : 'text-ink/65 group-hover:text-ink',
                      )}
                    >
                      {e.nome}
                    </span>
                  </button>

                  <div
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(.22,1,.36,1)]',
                      on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-8 pl-9 md:pl-14">
                        <img src={e.img} alt={e.alt} className="mb-5 aspect-[4/3] w-full object-cover lg:hidden" loading="lazy" />
                        <p className="max-w-md leading-relaxed text-mute lg:text-[1.1rem]">{e.texto}</p>
                        <a
                          href={contato.whatsapp}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-2 text-sm text-clay underline decoration-sand/40 underline-offset-4 transition-colors hover:text-ink"
                        >
                          Quero saber mais <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

const papeis = ['fotógrafa', 'recepcionista', 'produtora', 'designer', 'quebra-galho', 'faz tudo']

function PapelRotativo() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % papeis.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative grid justify-items-start overflow-hidden align-bottom sm:inline-grid">
      {papeis.map((p) => (
        <span key={p} aria-hidden className="invisible col-start-1 row-start-1 italic">
          {p}
        </span>
      ))}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={papeis[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.7, ease }}
          className="col-start-1 row-start-1 italic text-clay"
        >
          {papeis[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Sobre() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="sobre" ref={ref} className="bg-linen">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden">
            <motion.img
              src="fotos/f17.jpg"
              alt="Priscilla Sousa sorrindo, olhando pela lente da câmera"
              style={{ y, scale: 1.16 }}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-4 font-serif text-sm italic text-mute">
            A pessoa por trás da câmera.
          </p>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">Muito prazer</p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal leading-[1.05]">
              Sou Priscilla, a <PapelRotativo />
              <br className="hidden sm:block" /> do Priscilla Sousa Fotografia.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 grid gap-6 text-[1.02rem] lg:text-[1.1rem] leading-relaxed text-mute md:grid-cols-2 md:gap-10">
            <p>
              Nasci e cresci em Divinópolis. Quando criança, pulava na frente de qualquer câmera
              nas festas da família. Mocinha, ganhei permissão para usar a Yashica 35 MF do meu
              pai e descobri que me saía melhor atrás das lentes. Queria comprar um filme por
              semana — e claro que ele não deixava.
            </p>
            <p>
              Me formei em Administração e Ciências Contábeis, mas o desejo de fotografar nunca foi
              embora. O tempo me ensinou a me dedicar ao que faz o coração bater mais forte. Hoje
              tenho meu próprio estúdio, e cada família que passa por ele leva um pedaço da minha
              história junto.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-12 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {[
              ['Yashica', 'a primeira câmera, do meu pai'],
              ['2008', 'dois anos trabalhando num estúdio da cidade'],
              ['Divinópolis', 'onde nasci e fotografo'],
            ].map(([n, t]) => (
              <div key={n}>
                <p className="font-serif text-2xl font-normal italic text-ink md:text-3xl">{n}</p>
                <p className="mt-1 text-xs leading-snug text-mute md:text-sm">{t}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Experiencia() {
  return (
    <section id="experiencia" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">A experiência</p>
          <h2 className="mt-5 font-serif text-[clamp(2.2rem,5vw,4rem)] font-normal leading-[1.02]">
            Do primeiro “oi” <em className="text-clay">à caixa com laço.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-3 md:gap-8 lg:gap-12">
          {etapas.map((e, i) => (
            <Reveal key={e.titulo} delay={i * 0.12} className={cn(i === 1 && 'md:mt-16')}>
              <div className="group overflow-hidden">
                <img
                  src={e.img}
                  alt={e.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-sans font-medium text-xs tracking-[0.2em] text-clay">0{i + 1}</span>
                <h3 className="font-serif text-3xl font-normal italic">{e.titulo}</h3>
              </div>
              <p className="mt-3 pl-9 leading-relaxed text-mute lg:text-[1.08rem]">{e.texto}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Depoimentos() {
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  const reduce = useReducedMotion()
  const n = depoimentos.length

  useEffect(() => {
    if (pausa || reduce) return
    const t = setTimeout(() => setI((v) => (v + 1) % n), 7000)
    return () => clearTimeout(t)
  }, [i, pausa, reduce, n])

  const d = depoimentos[i]

  return (
    <section
      id="depoimentos"
      className="relative overflow-hidden border-y border-line bg-linen"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
    >
      <div className="mx-auto max-w-5xl px-5 py-24 md:py-36">
        <Reveal className="text-center">
          <p className="eyebrow">Quem já viveu</p>
        </Reveal>

        <div className="relative mt-10 min-h-[300px] md:min-h-[260px]" aria-live="polite">
          <span aria-hidden className="pointer-events-none mb-2 block h-[3.6rem] select-none overflow-hidden text-center font-serif text-[6.5rem] leading-[0.9] text-sand">
            “
          </span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.9, ease }}
              className="relative text-center"
            >
              <blockquote className="font-serif text-[clamp(1.5rem,3.2vw,2.6rem)] font-normal italic leading-[1.25] text-ink">
                {d.texto}
              </blockquote>
              <figcaption className="eyebrow mt-8">{d.nome}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            onClick={() => setI((v) => (v - 1 + n) % n)}
            className="grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            aria-label="Depoimento anterior"
          >
            <ArrowLeft className="size-4" strokeWidth={1.25} />
          </button>
          <div className="flex gap-2">
            {depoimentos.map((x, k) => (
              <button
                key={x.nome}
                onClick={() => setI(k)}
                aria-label={`Depoimento de ${x.nome}`}
                aria-current={k === i}
                className="grid h-6 place-items-center"
              >
                <span className={cn('block h-px transition-all duration-700', k === i ? 'w-8 bg-ink' : 'w-3 bg-ink/25')} />
              </button>
            ))}
          </div>
          <button
            onClick={() => setI((v) => (v + 1) % n)}
            className="grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            aria-label="Próximo depoimento"
          >
            <ArrowRight className="size-4" strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </section>
  )
}

function Galeria() {
  const [aberta, setAberta] = useState<number | null>(null)
  const n = galeria.length

  useEffect(() => {
    if (aberta === null) return
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAberta(null)
      if (e.key === 'ArrowRight') setAberta((v) => (v === null ? v : (v + 1) % n))
      if (e.key === 'ArrowLeft') setAberta((v) => (v === null ? v : (v - 1 + n) % n))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [aberta, n])

  return (
    <section id="galeria" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Fragmentos</p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,5vw,4rem)] font-normal leading-[1.02]">
              Pedaços de <em className="text-clay">muitas famílias.</em>
            </h2>
          </div>
          <a
            href={contato.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-clay"
          >
            <InstagramIcon className="size-4" /> mais no @prisousafotografia
          </a>
        </Reveal>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {galeria.map((g, k) => (
            <Reveal key={g.src} delay={(k % 3) * 0.08} className="break-inside-avoid">
              <button
                onClick={() => setAberta(k)}
                className="group relative block w-full overflow-hidden"
                aria-label={`Ampliar foto: ${g.alt}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  style={{ aspectRatio: `${g.w} / ${g.h}` }}
                  className="w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/10" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {aberta !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1c1816]/95 p-4 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setAberta(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Foto ampliada"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={aberta}
                src={galeria[aberta].src}
                alt={galeria[aberta].alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease }}
                className="max-h-[82vh] max-w-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-xs tracking-[0.25em] text-ivory/80">
              {String(aberta + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </p>
            <button
              className="absolute right-4 top-4 grid size-11 place-items-center text-ivory/80 hover:text-ivory"
              onClick={() => setAberta(null)}
              aria-label="Fechar"
            >
              <X className="size-6" strokeWidth={1.25} />
            </button>
            <button
              className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center text-ivory/70 hover:text-ivory md:left-6"
              onClick={(e) => { e.stopPropagation(); setAberta((aberta - 1 + n) % n) }}
              aria-label="Foto anterior"
            >
              <ArrowLeft className="size-6" strokeWidth={1.25} />
            </button>
            <button
              className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center text-ivory/70 hover:text-ivory md:right-6"
              onClick={(e) => { e.stopPropagation(); setAberta((aberta + 1) % n) }}
              aria-label="Próxima foto"
            >
              <ArrowRight className="size-6" strokeWidth={1.25} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function Contato() {
  const info = [
    { icon: Phone, label: 'Telefone', valor: contato.telefone, href: 'tel:+5537991287763' },
    { icon: Mail, label: 'E-mail', valor: contato.email, href: `mailto:${contato.email}` },
    { icon: MapPin, label: 'Estúdio', valor: `${contato.endereco}, ${contato.cidade}`, href: contato.mapa },
    { icon: Clock, label: 'Atendimento', valor: contato.horario },
  ]

  return (
    <section id="contato" className="relative overflow-hidden bg-ink text-ivory">
      <img
        src="fotos/f09.jpg"
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.08]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow !text-sand">Contato</p>
            <h2 className="mt-5 font-serif text-[clamp(3rem,8vw,7rem)] font-normal leading-[0.92]">
              Chegou <em className="text-sand">a sua vez.</em>
            </h2>
            <p className="mt-8 max-w-md leading-relaxed text-ivory/90">
              Me conta o que você quer guardar — a barriga, a chegada, o primeiro aninho, a família
              toda reunida. Respondo pelo WhatsApp com carinho.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={contato.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-sm tracking-wide text-ink transition-colors duration-500 hover:bg-sand hover:text-ivory"
              >
                <MessageCircle className="size-4" strokeWidth={1.5} />
                Conversar no WhatsApp
              </a>
              <a
                href={contato.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-ivory/25 px-7 py-4 text-sm tracking-wide text-ivory transition-colors duration-500 hover:border-ivory"
              >
                <InstagramIcon className="size-4" />
                Instagram
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-5">
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {info.map(({ icon: Icon, label, valor, href }) => {
                const conteudo = (
                  <>
                    <Icon className="mt-0.5 size-4 shrink-0 text-sand" strokeWidth={1.25} />
                    <span>
                      <span className="eyebrow block !text-ivory/65">{label}</span>
                      <span className="mt-1 block text-ivory/90">{valor}</span>
                    </span>
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex gap-4 py-5 transition-colors hover:text-sand">
                        {conteudo}
                      </a>
                    ) : (
                      <div className="flex gap-4 py-5">{conteudo}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>

      <footer className="relative border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 text-xs text-ivory/75 md:flex-row lg:text-sm md:px-10">
          <img src="fotos/logo.png" alt="Priscilla Sousa Fotografia" className="h-10 w-auto opacity-70 invert" />
          <div className="flex flex-wrap justify-center gap-6">
            <a href={contato.instagram} target="_blank" rel="noreferrer" className="hover:text-ivory">Instagram</a>
            <a href={contato.facebook} target="_blank" rel="noreferrer" className="hover:text-ivory">Facebook</a>
            <a href={contato.youtube} target="_blank" rel="noreferrer" className="hover:text-ivory">YouTube</a>
            <a href="privacidade.html" className="underline decoration-ivory/30 underline-offset-4 hover:text-ivory">Privacidade</a>
          </div>
          <p className="text-center md:text-right">© {ano} Priscilla Sousa Fotografia · {contato.cidade}</p>
        </div>
      </footer>
    </section>
  )
}

function WhatsFlutuante() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={contato.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="Conversar com a Priscilla no WhatsApp"
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.5, ease }}
          className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-sand text-ivory shadow-[0_18px_40px_-14px_rgba(42,37,34,0.5)] transition-colors hover:bg-clay"
        >
          <MessageCircle className="size-6" strokeWidth={1.4} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    lenis = new Lenis({ lerp: 0.085 })
    let id = 0
    const raf = (time: number) => {
      lenis?.raf(time)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis?.destroy()
      lenis = null
    }
  }, [reduce])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Historias />
        <Ensaios />
        <Sobre />
        <Experiencia />
        <Depoimentos />
        <Galeria />
        <Contato />
      </main>
      <WhatsFlutuante />
    </>
  )
}
