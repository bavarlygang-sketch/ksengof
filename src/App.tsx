import { useEffect, useRef, useState, type ReactNode } from 'react'

const assetPathPrefix = '/assets'
const art = {
  down: '575da8220ac71585.svg', photo: 'ebb4ac4af206d3b1.svg',
  star: 'd629f58bc390ff49.svg', up: 'dc192ff3c2b6e10a.svg',
  menu: '203e00fdb4256ffb.svg', close: '2068a8660552d6df.svg',
  go: 'f078cc078b42afde.svg', document: '78e32daf3f1560a3.svg',
}

const nav = [
  ['about', 'Обо мне'], ['family', 'Семья'], ['education', 'Образование'],
  ['hobbies', 'Увлечения'], ['reviews', 'Отзывы учителей'], ['achievements', 'Достижения'],
] as const
const education = [
  ['Сейчас', 'Школа и профильные предметы', 'Место для названия школы, класса и любимых предметов.'],
  ['В течение года', 'Школьные проекты', 'Здесь можно описать тему проекта, свою роль и результат работы.'],
  ['Вне уроков', 'Дополнительные занятия', 'Место для кружков, интенсивов или опыта школьного самоуправления.'],
]
const tones = ['bg-sage', 'bg-sand', 'bg-lime'] as const
const awards: { kind: string; title: string; tone: string; photo?: string }[] = [
  { kind: 'ГРАМОТА', title: 'Грамота за участие в школьном проекте', tone: tones[0] },
  { kind: 'СЕРТИФИКАТ', title: 'Сертификат образовательной программы', tone: tones[1] },
  { kind: 'ДИПЛОМ', title: 'Диплом участника выставки исследовательских и творческих работ', tone: tones[2] },
]
const hobbies: { title: string; text: string; tone: string; photo?: string }[] = [
  { title: 'Волейбол', text: 'Тренировки развивают выносливость и учат слышать команду.', tone: 'bg-portrait' },
  { title: 'Музыка', text: 'Люблю петь и открывать для себя новые песни.', tone: tones[1] },
  { title: 'Природа и исследования', text: 'Наблюдаю за природой и ищу ответы на маленькие большие вопросы.', tone: tones[2] },
]
const reviews: { role: string; text: string; name?: string; photo?: string }[] = [
  { role: 'Классный руководитель', text: 'Ксения умеет слышать других и брать на себя ответственность. В командной работе она помогает ребятам довести общую идею до результата.' },
  { role: 'Учитель-предметник', text: 'Ксения не останавливается на первом ответе: она задаёт уточняющие вопросы и старается понять, как устроено явление.' },
  { role: 'Руководитель проекта', text: 'Ксения внимательно относится к обратной связи и использует её, чтобы сделать свою работу лучше.' },
]

const wrap = 'mx-auto w-full max-w-[1512px] px-4 min-[360px]:px-6 sm:px-10 lg:px-16'
const label = 'font-control text-xs font-semibold leading-[18px] tracking-[.09em]'
const heading = 'font-headline text-[clamp(34px,8.5vw,52px)] leading-[1.02] font-extrabold tracking-[-.07em] md:text-[clamp(52px,6vw,96px)]'
const press = 'cursor-pointer transition-[background-color,color,border-color,transform,box-shadow] duration-200 motion-safe:active:scale-[.95]'
const card = 'overflow-hidden rounded-[22px] border border-line bg-sheet'
const titleStyle = 'font-headline text-xl leading-[1.25] font-extrabold tracking-[-.035em] lg:text-2xl'
const number = (n: number) => String(n).padStart(2, '0')
const sectionSpace = 'py-12 sm:py-16 lg:py-24'
const split = 'grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16'

function Icon({ name }: { name: keyof typeof art }) {
  return <img src={`${assetPathPrefix}/${art[name]}`} alt="" aria-hidden="true" />
}

function SectionLabel({ index, children }: { index: number; children: ReactNode }) {
  return <div className={`${label} flex items-center gap-3 font-bold text-moss`}>
    <span className="rounded-full border border-current px-2.5 py-1">{number(index)}</span>{children}
  </div>
}

function ChapterTitle({ index, kicker, children, dark = false }: { index: number; kicker: string; children: ReactNode; dark?: boolean }) {
  return <div data-reveal className="mb-6 text-center sm:mb-9 lg:mb-11">
    <div className="flex justify-center">
      {dark ? <div className={`${label} flex items-center gap-3 text-lime`}><span className="rounded-full border border-current px-2.5 py-1">{number(index)}</span>{kicker}</div> : <SectionLabel index={index}>{kicker}</SectionLabel>}
    </div>
    <h2 className={`${heading} mt-4 text-balance`}>{children}</h2>
  </div>
}

function PhotoSquare({ kind, src, alt, children, className = '' }: {
  kind?: 'portrait' | 'family' | 'school'; src?: string; alt: string; children?: ReactNode; className?: string
}) {
  const [failed, setFailed] = useState<string | null>(null)
  const visible = src && failed !== src
  return <div className={`relative isolate grid aspect-square min-w-0 w-full place-items-center overflow-hidden rounded-[22px] border border-white/80 sm:rounded-[30px] ${className}`}>
    {visible ? <img className="absolute inset-0 size-full object-cover" src={src} alt={alt} loading="lazy" onError={() => setFailed(src)} /> : children ? children : <>
      <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 400 400" fill="none">
        <g stroke="#fffaff" strokeWidth="1.3">
          <circle cx="200" cy="192" r="141" strokeDasharray="2 6" />
          <ellipse cx="200" cy="192" rx="149" ry="108" transform="rotate(-28 200 192)" />
          <ellipse cx="200" cy="192" rx="149" ry="108" transform="rotate(28 200 192)" />
        </g>
        <g stroke="#7e508f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#fff4fb">
          {kind === 'family' ? <>
            <path d="M119 174l81-68 81 68v99a10 10 0 0 1-10 10H129a10 10 0 0 1-10-10z" />
            <path d="M106 185l94-79 94 79M177 224c-27-21 1-51 23-29 22-22 50 8 23 29l-23 19z" fill="#f3cbdf" />
          </> : kind === 'school' ? <>
            <path d="M109 144c25-8 64-9 91 17 27-26 66-25 91-17v103c-30-8-62-3-91 14-29-17-61-22-91-14z" />
            <path d="M200 161v100m-70-92c15-1 31 2 48 11m-48 14c15-1 31 2 48 11m44-25c17-9 33-12 48-11m-48 36c17-9 33-12 48-11" fill="none"/>
          </> : <>
            <rect x="137" y="104" width="126" height="177" rx="63" />
            <circle cx="200" cy="177" r="26" fill="#ead2f3" />
            <path d="M157 250a43 43 0 0 1 86 0Z" fill="#ead2f3" />
          </>}
        </g>
        <path d="M83 117q1 11 12 12-11 1-12 12-1-11-12-12 11-1 12-12Zm232 122q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z" fill="#fff6dd"/>
      </svg>
      <span className={`${label} absolute bottom-[7%] rounded-full bg-sheet/90 px-3 py-1.5 text-pine`}>{alt}</span>
    </>}
  </div>
}

function Arrow({ left }: { left?: boolean }) {
  return <svg aria-hidden="true" className={left ? 'rotate-180' : ''} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 12h14m-5-5 5 5-5 5" />
  </svg>
}

function CoverArt() {
  return <div className="relative isolate aspect-square w-full max-w-[510px] overflow-hidden rounded-[24px] border border-white/80 bg-[#d1b6f0] p-4 shadow-[0_22px_70px_-36px_#61387e] min-[360px]:p-5 sm:p-6 lg:rounded-[36px] lg:p-8">
    <svg aria-hidden="true" viewBox="0 0 600 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full">
      <defs>
        <linearGradient id="cover-wash" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#efcbdf"/><stop offset=".55" stopColor="#d5baf1"/><stop offset="1" stopColor="#a68cdb"/></linearGradient>
        <radialGradient id="flower-petal" cx=".43" cy=".28" r=".78"><stop stopColor="#fff3d8"/><stop offset=".62" stopColor="#ffc8e1"/><stop offset="1" stopColor="#b16eb9"/></radialGradient>
        <radialGradient id="flower-core"><stop stopColor="#fff9d7"/><stop offset=".65" stopColor="#ffe0a1"/><stop offset="1" stopColor="#e896be"/></radialGradient>
        <path id="cover-petal" d="M0 15C-54 1 -78-57 -53-104C-40-137 -6-161 14-203C56-185 67-131 55-93C48-62 31-13 0 15Z"/>
        <path id="cover-vein" d="M2 3Q-15-62 14-177M2-7Q-28-52-38-99M4-15Q27-62 41-117" />
      </defs>
      <path d="M0 0h600v520H0z" fill="url(#cover-wash)"/>
      <g fill="none" stroke="#fff8fb" opacity=".63" strokeWidth="1">
        <ellipse cx="307" cy="263" rx="240" ry="177" transform="rotate(-32 307 263)" />
        <ellipse cx="307" cy="263" rx="240" ry="199" transform="rotate(26 307 263)" />
        <circle cx="307" cy="263" r="214" strokeDasharray="2 7" />
      </g>
      <g transform="translate(308 258) rotate(18)">
        {[0, 72, 144, 216, 288].map(rotation => <g key={rotation} transform={`rotate(${rotation})`}>
          <use href="#cover-petal" fill="url(#flower-petal)" stroke="#fff3f7" strokeWidth="1.5" />
          <use href="#cover-vein" fill="none" stroke="#fff5f3" strokeWidth="1.2" opacity=".66" />
        </g>)}
        <circle r="37" fill="url(#flower-core)" stroke="#ffeef1" strokeWidth="1.5" />
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="0" cy="-20" rx="2.6" ry="4.8" transform={`rotate(${i * 30})`} fill="#99577e" opacity=".82" />)}
        <circle r="7" fill="#99577e"/>
      </g>
      <path fill="#fff6df" d="M104 119q2 15 17 17-15 2-17 17-2-15-17-17 15-2 17-17Zm389 232q2 13 15 15-13 2-15 15-2-13-15-15 13-2 15-15ZM483 98q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z"/>
    </svg>
    <div className={`${label} flex justify-between gap-2 text-pine`}><span className="rounded-full bg-sheet/90 px-3 py-1.5">УЧЕНИК ГОДА</span></div>
    <div className={`${label} absolute inset-x-4 bottom-4 flex justify-between gap-2 text-pine min-[360px]:inset-x-5 min-[360px]:bottom-5 sm:inset-x-6 sm:bottom-6 lg:inset-x-8 lg:bottom-8`}>
      <span className="rounded-full bg-sheet/90 px-3 py-1.5">ЛИЧНОЕ ПОРТФОЛИО</span><span aria-hidden="true" className="grid size-[30px] place-items-center rounded-full bg-sheet/90 text-lg leading-none">✦</span>
    </div>
  </div>
}

function HobbyArt({ index }: { index: number }) {
  return <svg aria-hidden="true" viewBox="0 0 160 122" className="h-28 w-auto lg:h-36" fill="none">
    <ellipse cx="80" cy="60" rx="62" ry="42" transform="rotate(-24 80 60)" stroke="#fffaff" strokeWidth="1.4" />
    <ellipse cx="80" cy="60" rx="62" ry="42" transform="rotate(24 80 60)" stroke="#fffaff" strokeWidth="1.4" />
    <g stroke="#663c76" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {index === 0 ? <>
        <circle cx="80" cy="61" r="34" fill="#fff1fa" />
        <path d="M80 61c-10-5-17-15-19-28m19 28c2 13-3 24-11 32m11-32c11-7 23-6 34-1M88 28c-8 8-10 22-8 33m-34 8c8 1 17-2 22-8m32 27c-2-12-5-19-20-27" />
      </> : index === 1 ? <>
        <path d="M69 82V44l36-11v36M69 52l36-11" />
        <ellipse cx="59" cy="83" rx="11" ry="7" transform="rotate(-20 59 83)" fill="#fff1fa" />
        <ellipse cx="95" cy="71" rx="11" ry="7" transform="rotate(-20 95 71)" fill="#fff1fa" />
        <path d="M48 46h12m-6-6v12m60 28h10m-5-5v10" />
      </> : <>
        <path d="M61 85c-18-22 2-45 46-53-2 37-21 60-46 53Z" fill="#fff5dc" />
        <path d="M49 96c16-21 27-32 43-48M72 69l-1-13m11 4 14 1m-32 18 16 1" />
      </>}
    </g>
    <path d="M28 29q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Zm105 48q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8Z" fill="#fffaff" />
  </svg>
}

function Carousel<T>({ items, title, dark = false, className = '', render }: {
  items: T[]; title: string; dark?: boolean; className?: string; render: (item: T, index: number) => ReactNode
}) {
  const [slide, setSlide] = useState({ index: 0, direction: 0, step: 0 })
  const touch = useRef<{ x: number; y: number } | null>(null)
  const previous = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const lastSwipe = useRef(0)
  const count = items.length
  const change = (direction: number) => setSlide(s => ({ index: (s.index + direction + count) % count, direction, step: s.step + 1 }))
  const arrowClass = `${press} grid size-11 shrink-0 place-items-center rounded-full border sm:size-12 ${dark ? 'border-[#b592c8] text-sheet hover:bg-lime hover:text-pine' : 'border-[#c8afda] bg-sheet text-pine hover:border-pine hover:bg-pine hover:text-sheet'}`
  return <div role="region" aria-roledescription="карусель" aria-label={title} className={className}
    onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const left = event.key === 'ArrowLeft'
      if (event.target instanceof HTMLElement && event.target.closest('[data-slide-content]')) {
        (left ? previous : next).current?.focus({ preventScroll: true })
      }
      change(left ? -1 : 1)
    }}>
    <div data-slide-content className="touch-pan-y" onTouchStart={e => {
      const p = e.touches[0]
      touch.current = p ? { x: p.clientX, y: p.clientY } : null
    }} onTouchCancel={() => { touch.current = null }} onTouchEnd={e => {
      const p = e.changedTouches[0]
      if (!p || !touch.current) return
      const dx = p.clientX - touch.current.x
      const dy = p.clientY - touch.current.y
      touch.current = null
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        lastSwipe.current = Date.now()
        change(dx < 0 ? 1 : -1)
      }
    }} onClickCapture={e => {
      if (Date.now() - lastSwipe.current < 350) {
        e.preventDefault()
        e.stopPropagation()
      }
    }}>
      <div className={dark ? '' : 'grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5'}>
        {items.map((_, position) => {
          const index = (slide.index + position) % count
          if (dark && position > 0) return null
          return <div key={position} className={`min-w-0 ${position === 1 ? 'hidden md:block' : position === 2 ? 'hidden lg:block' : ''}`}>
            <div key={slide.step} className={`h-full ${slide.direction < 0 ? 'motion-safe:animate-slide-left' : slide.direction > 0 ? 'motion-safe:animate-slide-right' : ''}`}>
              {render(items[index], index)}
            </div>
          </div>
        })}
      </div>
    </div>
    <div className={`mt-4 flex min-w-0 items-center justify-between gap-1 border-t pt-3 sm:gap-2 ${dark ? 'border-[#826095]' : 'border-line'}`}>
      <div className={`${label} whitespace-nowrap tabular-nums ${dark ? 'text-lime' : 'text-moss'}`} aria-live="polite" aria-atomic="true">
        <span className="sr-only">Карточка </span>{number(slide.index + 1)} <span aria-hidden="true">/</span><span className="sr-only"> из </span> {number(count)}
      </div>
      <div className="flex items-center">
        {items.map((_, i) => <button key={i} type="button" aria-label={`Карточка ${i + 1}`} aria-current={slide.index === i ? 'true' : undefined}
          onClick={() => { if (i !== slide.index) change(i - slide.index) }}
          className={`${press} grid size-11 place-items-center rounded-full`}>
          <span className={`h-1.5 rounded-full transition-[width,background-color] ${slide.index === i ? `w-5 ${dark ? 'bg-lime' : 'bg-pine'}` : `w-1.5 ${dark ? 'bg-[#c6a8d3]' : 'bg-[#a783b4]'}`}`} />
        </button>)}
      </div>
      <div className="flex gap-1 sm:gap-2">
        <button ref={previous} type="button" onClick={() => change(-1)} aria-label="Предыдущая карточка" className={arrowClass}><Arrow left /></button>
        <button ref={next} type="button" onClick={() => change(1)} aria-label="Следующая карточка" className={arrowClass}><Arrow /></button>
      </div>
    </div>
  </div>
}

function DocumentArt({ item, large = false }: { item: typeof awards[number]; large?: boolean }) {
  return <span className={`${item.tone} grid place-items-center ${large ? 'rounded-xl p-[18px]' : 'aspect-square bg-[radial-gradient(ellipse_at_top,#ffffffa6,transparent_75%)] p-3'}`}>
    <span className={`flex flex-col items-center justify-center border border-line bg-sheet text-pine ${large ? 'w-full gap-3 px-2 py-[29px]' : 'aspect-[.76] w-[66%] min-w-[124px] gap-2.5 px-2 py-3 shadow-[0_8px_20px_#53316c22] lg:gap-3'}`}>
      <Icon name={large ? 'document' : 'star'} />
      <span className={large ? 'font-display text-[24px] leading-7 tracking-[-.02em]' : label}>{item.kind}</span>
      <span className={`h-px bg-line ${large ? 'w-[126px]' : 'w-[68px]'}`} />
      <span className={`h-px bg-line ${large ? 'w-[96px]' : 'w-[46px]'}`} />
      <span className={large ? `${label} text-moss` : 'font-caption text-xs leading-[18px] text-moss'}>{large ? 'ОБРАЗЕЦ' : 'Образец'}</span>
    </span>
  </span>
}

function AwardImage({ item, large = false }: { item: typeof awards[number]; large?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (!item.photo || failed) return <DocumentArt item={item} large={large} />
  return <img src={item.photo} alt={item.title} loading="lazy" onError={() => setFailed(true)} className={large ? 'max-h-[60dvh] w-full object-contain' : `aspect-square w-full object-contain ${item.tone}`} />
}

function Modal({ id, labelText, open, onClose, children }: { id: string; labelText: string; open: boolean; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) dialog.close()
  }, [open])
  return <dialog id={id} ref={ref} aria-labelledby={`${id}-title`} onClose={onClose}
    onClick={e => { if (e.target === e.currentTarget) onClose() }}
    className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[390px] overflow-auto rounded-[20px] border border-line bg-sheet text-ink shadow-2xl backdrop:bg-pine/55 backdrop:backdrop-blur-[3px] motion-safe:open:animate-enter">
    <div className="grid gap-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 id={`${id}-title`} className={`${label} text-moss`}>{labelText}</h2>
        <button type="button" autoFocus onClick={onClose} aria-label="Закрыть окно" className={`${press} grid size-11 place-items-center rounded-[10px] bg-sage hover:bg-lime`}><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </dialog>
}

function ReviewCard({ item }: { item: typeof reviews[number] }) {
  const [failed, setFailed] = useState(false)
  return <figure className="flex min-h-[340px] flex-col items-start rounded-[24px] border border-[#865e99] bg-[#482953] p-5 sm:min-h-[350px] sm:p-9">
    <p className={`${label} mb-4 rounded-full border border-[#b592c8] px-3 py-1 text-lime`}>ПРИМЕР ОТЗЫВА</p>
    <blockquote className="mb-6 flex-1 font-display text-[23px] leading-[1.36] text-sheet sm:text-[32px]">«{item.text}»</blockquote>
    <figcaption className={`${label} flex items-center gap-4 text-lime`}>
      <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-sage ring-1 ring-lime/30">
        {item.photo && !failed ? <img className="size-full object-cover" src={item.photo} alt={item.name ?? item.role} onError={() => setFailed(true)} /> : <Icon name="photo" />}
      </span>
      <span><span className="block text-sm tracking-normal text-sheet">{item.name ?? item.role}</span>{item.name ? item.role : 'Место для фото'}</span>
    </figcaption>
  </figure>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [document, setDocument] = useState<typeof awards[number] | null>(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements = window.document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        if (el.dataset.reveal === 'waiting') el.dataset.reveal = 'ready'
        observer.unobserve(el)
      })
    }, { rootMargin: '0px 0px -18px 0px', threshold: 0 })
    elements.forEach(el => {
      if (el.getBoundingClientRect().top >= window.innerHeight) {
        el.dataset.reveal = 'waiting'
        observer.observe(el)
      }
    })
    return () => {
      observer.disconnect()
      elements.forEach(el => { delete el.dataset.reveal })
    }
  }, [])
  return (
    <div id="top">
      <header className="sticky top-0 z-20 border-b border-line bg-sheet/95 backdrop-blur">
        <div className={`${wrap} flex min-h-[66px] items-center justify-between gap-3 lg:min-h-[76px]`}>
          <a href="#top" className={`${press} flex min-h-11 items-center gap-2.5 rounded-md text-ink`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-pine text-lg text-sheet" aria-hidden="true">✦</span>
            <span className="font-headline text-[17px] leading-6 font-extrabold tracking-[-.045em] lg:text-[20px]">Ксения Гофман</span>
          </a>
          <nav aria-label="Разделы портфолио" className="hidden items-center gap-1 lg:flex xl:gap-3">
            {nav.map(([id, text]) => <a key={id} href={`#${id}`} className={`${press} inline-flex min-h-11 items-center rounded-full px-2.5 font-control text-sm font-semibold text-pine hover:bg-sage lg:px-3.5`}>{text}</a>)}
          </nav>
          <button type="button" aria-haspopup="dialog" aria-controls="navigation-dialog" aria-expanded={menu} onClick={() => setMenu(true)}
            className={`${press} flex min-h-11 items-center gap-2 rounded-xl bg-sage px-3 font-control text-sm font-semibold text-pine hover:bg-lime lg:hidden`}>
            <Icon name="menu" /> Меню
          </button>
        </div>
      </header>
      <main>
        <section className="overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_82%_12%,#efcbe1,transparent_54%),linear-gradient(115deg,#fff3e9_0%,#f9edf8_48%,#e9defa_100%)]" aria-labelledby="hero-title">
          <div className={`${wrap} pt-9 pb-10 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20`}>
            <div className="mb-6 text-center motion-safe:animate-enter sm:mb-9">
              <div className={`${label} mb-4 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[#d5b8df] bg-sheet/70 px-3.5 py-2 text-pine`}>
                <span aria-hidden="true" className="text-accent">✦</span> ПОРТФОЛИО УЧЕНИЦЫ <span aria-hidden="true">/</span> 10 КЛАСС
              </div>
              <h1 id="hero-title" className="font-headline text-[clamp(41px,9.5vw,72px)] leading-[1.06] font-extrabold tracking-[-.075em] md:text-[clamp(66px,7.5vw,110px)]">
                Ксения <em className="inline-block pb-1 font-display-accent font-normal tracking-[-.075em] text-accent">Гофман</em>
              </h1>
            </div>
            <div className={`${split} mx-auto max-w-[1040px] motion-safe:animate-enter`}>
              <div className="mx-auto w-full max-w-[510px]"><CoverArt /></div>
              <div className="min-w-0">
                <p className="font-headline text-2xl leading-tight font-extrabold tracking-[-.05em] sm:text-3xl lg:text-[45px]">Привет! Это моё портфолио</p>
                <p className="mt-3 max-w-[455px] text-base leading-[1.6] text-copy lg:text-xl">Учусь задавать вопросы, пробовать новое и доводить начатое до конца.</p>
                <div className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                  <a href="#about" className={`${press} inline-flex min-h-12 items-center gap-3 rounded-full bg-pine px-4 font-control text-sm font-semibold text-sheet hover:bg-[#58366e] sm:px-6`}>Обо мне <Icon name="down" /></a>
                  <a href="#achievements" className={`${press} inline-flex min-h-12 items-center gap-2 rounded-full border border-[#c7a8d4] bg-sheet/65 px-4 font-control text-sm font-semibold text-pine hover:bg-sage sm:px-6`}>Достижения <Arrow /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <nav aria-label="Главы портфолио" className="hidden border-b border-line bg-sheet lg:block">
          <div className={`${wrap} grid grid-cols-6`}>
            {nav.map(([id, text], i) => <a key={id} href={`#${id}`} className={`${press} flex min-h-16 items-center justify-center gap-3 border-l border-line px-3 text-center font-headline text-sm font-extrabold text-ink last:border-r hover:bg-sage`}>
              <span className={`${label} text-moss`}>{number(i + 1)}</span>{text}
            </a>)}
          </div>
        </nav>

        <section id="about" className="scroll-mt-[76px] border-t border-line bg-sheet">
          <div className={`${wrap} ${sectionSpace}`}>
            <ChapterTitle index={1} kicker="ЗНАКОМСТВО">Обо мне</ChapterTitle>
            <div className={`${split} mx-auto max-w-[1040px]`}>
              <div data-reveal><PhotoSquare kind="portrait" alt="Место для портрета" className="bg-[linear-gradient(135deg,#f9dce7,#dfd0f7)]" /></div>
              <div data-reveal>
                <h3 className={titleStyle}>Привет! Я Ксения.</h3>
                <p className="mt-3 text-base leading-[1.65] text-copy lg:text-xl">Мне нравится исследовать, как устроен мир, работать в команде и превращать идеи в школьные проекты. Здесь я собираю то, чему учусь в школе и за её пределами.</p>
                <div className="mt-5 rounded-[22px] bg-sage p-5 lg:mt-7 lg:p-6"><h3 className={titleStyle}>Мои принципы</h3><p className="mt-2 text-base leading-[26px] text-copy">Быть любознательной, уважать чужие идеи и брать ответственность за свою часть работы.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="family" className="scroll-mt-[76px] border-y border-line bg-[linear-gradient(145deg,#faebed,#f3e7fb)]">
          <div className={`${wrap} ${sectionSpace}`}>
            <ChapterTitle index={2} kicker="БЛИЗКИЕ И ТРАДИЦИИ">Моя <span className="text-accent">семья</span></ChapterTitle>
            <figure data-reveal className={`${card} mx-auto max-w-[570px] p-2.5 sm:p-3.5`}>
              <PhotoSquare kind="family" alt="Место для семейного фото" className="bg-[linear-gradient(145deg,#f5d3dd,#efcce6)]" />
              <figcaption className="px-4 pt-5 pb-4 text-center sm:px-8 sm:pt-6 sm:pb-6">
                <h3 className={titleStyle}>Близкие и семейные традиции</h3>
                <p className="mt-2 text-base leading-[1.65] text-copy">Здесь будет история о моей семье, наших традициях и поддержке друг друга.</p>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="education" className="scroll-mt-[76px] bg-sheet">
          <div className={`${wrap} ${sectionSpace}`}>
            <ChapterTitle index={3} kicker="ПУТЬ И ОПЫТ">Образование <span className="text-accent">и опыт</span></ChapterTitle>
            <div className={`${split} mx-auto max-w-[1040px]`}>
              <div data-reveal><PhotoSquare kind="school" alt="Место для школьного фото" className="bg-[linear-gradient(145deg,#e8ddfa,#ddd2f5)]" /></div>
              <div data-reveal>
                <p className="mb-4 text-base leading-[1.6] text-copy lg:text-lg">Школа, проекты и занятия, которые помогают мне находить свои интересы.</p>
                <ol className="grid gap-2.5">
                  {education.map(([time, title, body], i) => <li key={title} className="flex items-start gap-3 rounded-[18px] border border-line bg-paper p-3.5 sm:gap-4 sm:p-4">
                    <span className={`${label} rounded-full bg-sage px-2.5 py-1.5 text-pine`}>{number(i + 1)}</span>
                    <div><p className="font-caption text-sm leading-[22px] text-moss">{time}</p><h3 className={titleStyle}>{title}</h3><p className="mt-1 text-sm leading-[22px] text-copy">{body}</p></div>
                  </li>)}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="hobbies" className="scroll-mt-[76px] border-t border-line bg-[linear-gradient(135deg,#fbedf3,#f5ecff)]">
          <div className={`${wrap} ${sectionSpace}`}>
            <ChapterTitle index={4} kicker="ВНЕ УРОКОВ">Мир <span className="text-accent">увлечений</span></ChapterTitle>
            <p data-reveal className="-mt-1 mb-6 text-center text-base leading-[1.6] text-copy lg:text-lg">Спорт, творчество и маленькие открытия за пределами класса.</p>
            <div data-reveal>
              <Carousel items={hobbies} title="Галерея увлечений" render={(item, index) =>
                <article className={`${card} h-full`}>
                  <PhotoSquare src={item.photo} alt={item.title} className={`${item.tone} bg-[radial-gradient(ellipse_at_top,#ffffffa6,transparent_75%)] text-pine`}>
                    <div className="flex flex-col items-center gap-3"><HobbyArt index={index} />
                      <span className={`${label} rounded-full bg-sheet/85 px-3 py-1`}>УВЛЕЧЕНИЕ / {number(index + 1)}</span>
                    </div>
                  </PhotoSquare>
                  <div className="min-h-[111px] px-5 py-5 lg:min-h-[132px] lg:px-6"><h3 className={titleStyle}>{item.title}</h3><p className="mt-2 text-base leading-[25px] text-copy">{item.text}</p></div>
                </article>
              } />
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-[76px] bg-pine text-sheet">
          <div className={`${wrap} ${sectionSpace}`}>
            <ChapterTitle index={5} kicker="ВЗГЛЯД СО СТОРОНЫ" dark>Отзывы <span className="text-[#f2c5e5]">учителей</span></ChapterTitle>
            <div data-reveal className="mx-auto min-w-0 max-w-[790px]"><Carousel items={reviews} title="Отзывы учителей" dark render={item => <ReviewCard item={item} />} /></div>
          </div>
        </section>

        <section id="achievements" className="scroll-mt-[76px] bg-sheet">
          <div className={`${wrap} ${sectionSpace}`}>
            <ChapterTitle index={6} kicker="ГРАМОТЫ, ДИПЛОМЫ И СЕРТИФИКАТЫ">Достижения</ChapterTitle>
            <p data-reveal className="-mt-1 mb-6 text-center text-base leading-[1.6] text-copy">Пока здесь образцы. Изображения можно открыть крупнее.</p>
            <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {awards.map(item => <div data-reveal key={item.kind}>
                <button type="button" onClick={() => setDocument(item)} aria-label={`Увеличить: ${item.title}`} aria-haspopup="dialog" aria-controls="document-dialog"
                  className={`${card} ${press} block w-full hover:border-moss hover:shadow-lg`}>
                  <AwardImage item={item} />
                </button>
              </div>)}
            </div>
          </div>
        </section>
      </main>
      <footer className={wrap}>
        <div className="flex min-h-[92px] items-center justify-between gap-4 py-4">
          <div><p className="font-control text-sm font-semibold">Ксения Гофман</p><p className="mt-1 text-sm leading-[22px] text-copy">Личное портфолио</p></div>
          <a href="#top" className={`${press} inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-control text-sm font-semibold text-pine hover:bg-sage`}>Наверх<Icon name="up" /></a>
        </div>
      </footer>
      <Modal id="navigation-dialog" labelText="НАВИГАЦИЯ" open={menu} onClose={() => setMenu(false)}>
        <nav aria-label="Мобильная навигация" className="grid gap-3">
          {nav.map(([id, text], i) => <a key={id} href={`#${id}`} onClick={e => { e.currentTarget.closest('dialog')?.close(); setMenu(false) }}
            className={`${press} flex min-h-11 items-center gap-3 rounded-[9px] bg-paper px-3 py-2 font-control text-sm font-semibold text-pine hover:bg-sage`}>
            <span className={`${label} text-moss`}>{number(i + 1)}</span><span className="flex-1">{text}</span><Icon name="go" />
          </a>)}
        </nav>
      </Modal>
      <Modal id="document-dialog" labelText="ПРОСМОТР ДОКУМЕНТА" open={document !== null} onClose={() => setDocument(null)}>
        {document && <><h3 className={titleStyle}>{document.title}</h3><AwardImage item={document} large />
          {!document.photo && <p className="text-sm leading-[22px] text-copy">Макет для демонстрации. Не является настоящим документом.</p>}</>}
      </Modal>
    </div>
  )
}
