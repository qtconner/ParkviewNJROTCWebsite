import { useEffect, useRef, useState } from 'react'
import { cadetResources, resourceGroups, resourceHref } from './cadetResources'

const legacy = 'https://sites.google.com/students.lrsd.org/pvnjrotc'
const album = 'https://photos.app.goo.gl/59h2QjGyXp8HVSKcA'
const nav = [['Home', 'home'], ['About', 'about'], ['Teams & Activities', 'teams'], ['Cadet Resources', 'resources'], ['Gallery', 'gallery']]
const pillars = [
  { icon: 'compass', title: 'Leadership', copy: 'Build the confidence to lead, make decisions, and take responsibility for your team.' },
  { icon: 'people', title: 'Citizenship', copy: 'Serve your school and community, and learn what it means to show up for others.' },
  { icon: 'shield', title: 'Discipline', copy: 'Develop the habits, focus, and follow-through that carry you beyond high school.' },
]
const teams = [
  { title: 'Color Guard', image: 'color-guard', alt: 'Parkview color guard with flags at an indoor event', copy: 'Present the colors at school events, athletic games, and community ceremonies.' },
  { title: 'Drill Team', image: 'field', alt: 'Parkview cadets lined up on a football field', copy: 'Build precision, teamwork, and confidence through marching and formation practice.' },
  { title: 'Community Service', image: 'community', alt: 'Students gathered around an outdoor picnic table', copy: 'Give back through volunteer projects and school activities in Little Rock.' },
]
const photos = [
  { image: 'teamwork', alt: 'A group of Parkview students gathered in a school atrium' },
  teams[0], teams[1],
]
const instructors = [
  { name: 'Command Master Chief McFadden', role: 'Senior Naval Science Instructor', image: 'mcfadden', email: 'voniya.mcfadden@lrsd.org' },
  { name: 'Petty Officer Rice', role: 'Naval Science Instructor', image: 'rice', email: 'kenneth.rice@lrsd.org' },
]

const paths: Record<string, React.ReactNode> = {
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6" /></>,
  external: <><path d="M7 17 17 7M7 7h10v10" /></>,
  pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m16.5 7.5-2.7 6.3-6.3 2.7 2.7-6.3z" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m1-15a3 3 0 0 1 0 6m5 9v-2a5 5 0 0 0-3-4.6" /></>,
  shield: <><path d="m12 22 3.7-2.1A9 9 0 0 0 20 12V5l-8-3-8 3v7a9 9 0 0 0 4.3 7.9z" /><path d="m8.5 12 2.3 2.3 4.7-4.7" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8" cy="9" r="1.5" /><path d="m3 17 5-4 4 3 4-6 5 5" /></>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Photo({ name, alt, className = '', priority = false }: { name: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`grid place-content-center justify-items-center gap-2 bg-navy text-ivory ${className}`}><Icon name="image" /><span className="text-sm">Photo unavailable</span></div>
    : <img src={`${import.meta.env.BASE_URL}parkview/${name}.webp`} alt={alt} className={className} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} onError={() => setFailed(true)} />
}

const wrap = 'mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-14'
const button = 'inline-flex min-h-[52px] items-center justify-center gap-3 px-5 text-sm font-bold transition-colors'

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <div className={`flex items-center gap-3 text-sm font-bold uppercase tracking-[.19em] ${light ? 'text-gold' : 'text-burgundy'}`}><span className="h-px w-7 shrink-0 bg-current" />{children}</div>
}

function Brand({ light = false }: { light?: boolean }) {
  const [logoFailed, setLogoFailed] = useState(false)
  return <a href="#home" aria-label="Parkview NJROTC home" className={`inline-flex min-h-11 items-center gap-2.5 sm:gap-3 ${light ? 'text-ivory' : 'text-navy'}`}>
    <span className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      {logoFailed
        ? <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-burgundy font-display text-xl font-bold text-white sm:size-[49px]">P</span>
        : <img src={`${import.meta.env.BASE_URL}parkview/school-logo.webp`} alt="Parkview High School logo" width={150} height={160} className="size-9 object-contain sm:size-[49px]" onError={() => setLogoFailed(true)} />}
      <Photo name="crest" alt="Navy JROTC crest" priority className="size-9 shrink-0 rounded-full object-cover sm:size-[49px]" />
    </span>
    <span><span className="block font-display text-[23px] leading-none font-bold tracking-[.035em] uppercase sm:text-[27px]">Parkview NJROTC</span><span className={`mt-1 hidden text-sm leading-tight font-semibold sm:block ${light ? 'text-[#d6dbe5]' : 'text-slate'}`}>Arts &amp; Science Magnet High School</span></span>
  </a>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'home')
  const resourceSlug = active.startsWith('resources/') ? active.slice('resources/'.length) : null
  const resource = resourceSlug ? cadetResources.find(page => page.slug === resourceSlug) : undefined
  const currentNav = resourceSlug !== null ? 'resources' : active
  const resourceHeading = useRef<HTMLHeadingElement>(null)
  const lastResource = useRef<string | null>(null)
  useEffect(() => {
    const syncLocation = () => setActive(window.location.hash.slice(1) || 'home')
    window.addEventListener('hashchange', syncLocation)
    return () => window.removeEventListener('hashchange', syncLocation)
  }, [])
  useEffect(() => {
    if (resourceSlug !== null) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      resourceHeading.current?.focus({ preventScroll: true })
    } else if (lastResource.current !== null) {
      const target = document.getElementById(active)
      target?.scrollIntoView({ behavior: 'instant' })
      target?.querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true })
    }
    lastResource.current = resourceSlug
    document.title = resourceSlug !== null
      ? `${resource?.title ?? 'Resource not found'} | Parkview NJROTC`
      : 'Parkview NJROTC | Great Leaders Start Here'
  }, [active, resourceSlug, resource])

  function navigate(id: string) {
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <div id="home">
      <a href="#main" onClick={event => {
        event.preventDefault()
        const main = document.getElementById('main')
        main?.focus({ preventScroll: true })
        main?.scrollIntoView()
      }} className="sr-only z-50 bg-gold p-3 text-navy focus:not-sr-only focus:absolute">Skip to content</a>
      <div className="bg-[#0d192b] text-[#e3e7ee]">
        <div className={`${wrap} flex min-h-9 items-center justify-between gap-2 py-1.5 text-sm`}>
          <span className="flex items-center gap-2"><Icon name="pin" size={15} /> Little Rock, Arkansas</span>
          <span className="hidden font-medium sm:block">Little Rock School District</span>
        </div>
      </div>
      <header className="relative z-10 border-b border-[#e8e0d2] bg-ivory">
        <div className={`${wrap} flex min-h-[76px] items-center justify-between gap-4 lg:min-h-[88px]`}>
          <div onClick={() => navigate('home')}><Brand /></div>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 min-[1100px]:flex xl:gap-8">
            {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => navigate(id)} aria-current={currentNav === id ? 'location' : undefined} className={`relative flex min-h-11 items-center whitespace-nowrap text-sm font-bold hover:text-burgundy ${currentNav === id ? 'text-burgundy after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-burgundy' : 'text-navy'}`}>{label}</a>)}
          </nav>
          <a href="#contact" onClick={() => navigate('contact')} className="hidden min-h-11 items-center gap-2 whitespace-nowrap bg-burgundy px-4 text-sm font-bold text-white hover:bg-[#65142a] min-[1100px]:inline-flex xl:px-5">Join NJROTC <Icon name="arrow" size={16} /></a>
          <button type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 shrink-0 place-items-center border border-line min-[1100px]:hidden"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} onKeyDown={(event) => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('button[aria-controls="mobile-nav"]')?.focus() } }} className="border-t border-line bg-ivory min-[1100px]:hidden">
          <div className={`${wrap} grid py-2`}>
            {[...nav, ['Join NJROTC', 'contact']].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => navigate(id)} aria-current={currentNav === id ? 'location' : undefined} className="flex min-h-11 items-center border-b border-line px-2 text-sm font-bold last:border-0 aria-[current=location]:text-burgundy">{label}</a>)}
          </div>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        {resourceSlug !== null ? (
          <article aria-labelledby="resource-title">
            <div className="border-b-4 border-gold bg-navy text-ivory">
              <div className={`${wrap} py-9 sm:py-12`}>
                <a href="#resources" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-gold hover:underline"><span className="rotate-180"><Icon name="arrow" size={17} /></span> All cadet resources</a>
                <Eyebrow light>Cadet resources</Eyebrow>
                <h1 ref={resourceHeading} tabIndex={-1} id="resource-title" className="mt-3 font-display text-[clamp(2.65rem,7vw,5rem)] leading-none font-bold uppercase">{resource?.title ?? 'Resource not found'}</h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#edf0f5] sm:text-lg">{resource?.description ?? 'This resource may have moved. Return to the directory to find the page you need.'}</p>
              </div>
            </div>
            <div className={`${wrap} py-10 sm:py-14`}>
              <div className="max-w-3xl space-y-5">
                {resource?.note && <p className="border-l-4 border-burgundy bg-[#f4e7e9] px-5 py-4 text-base leading-relaxed text-navy">{resource.note}</p>}
                {resource?.sections.map(({ title, text, list, numbered, columns }) => {
                  const List = numbered ? 'ol' : 'ul'
                  return <section key={title} className="border border-line bg-[#fffcf6] p-5 sm:p-7">
                    <h2 className="font-display text-[29px] leading-none font-bold uppercase">{title}</h2>
                    {text && <p className="mt-3 text-base leading-relaxed whitespace-pre-line text-slate">{text}</p>}
                    {list && <List className={`mt-3 space-y-2 ps-6 text-base leading-relaxed text-slate ${numbered ? 'list-decimal' : 'list-disc'} ${columns ? 'sm:columns-2 sm:gap-10' : ''}`}>
                      {list.map(item => <li key={item} className="break-inside-avoid ps-1">{item}</li>)}
                    </List>}
                  </section>
                })}
              </div>
            </div>
          </article>
        ) : <>
        <section aria-labelledby="hero-title" className="relative isolate flex min-h-[610px] flex-col justify-end overflow-hidden border-b-4 border-gold bg-navy text-ivory sm:min-h-[620px] lg:min-h-[570px] lg:justify-center">
          <div className="absolute inset-x-0 top-0 -z-20 h-[61%] lg:inset-y-0 lg:right-0 lg:left-[36%] lg:h-full">
            <Photo name="hero" alt="Two Parkview color guard cadets holding the American flag and a second flag" priority className="h-full w-full object-cover object-[50%_36%] lg:object-[50%_39%]" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#101e33_0%,#101e33_35%,#101e33de_48%,transparent_78%)] lg:bg-[linear-gradient(90deg,#101e33_0%,#101e33_36%,#101e33ef_43%,#101e336a_60%,#101e3312_83%),linear-gradient(0deg,#101e3399,transparent_30%)]" />
          <div className={`${wrap} pt-[245px] pb-14 sm:pb-16 lg:py-[75px]`}>
            <Eyebrow light>Parkview High School · Navy JROTC</Eyebrow>
            <h1 id="hero-title" className="mt-4 font-display text-[clamp(3.45rem,10vw,5.9rem)] leading-[.92] font-bold tracking-[-.018em] uppercase">Great leaders<br /><span className="text-gold">start here.</span></h1>
            <p className="mt-5 max-w-[400px] text-base leading-relaxed text-[#edf0f5] sm:text-lg">Building leaders of character through citizenship, discipline, and service at Parkview Arts &amp; Science Magnet High School.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#about" onClick={() => navigate('about')} className={`${button} bg-gold text-navy hover:bg-[#f2d68f]`}>Explore the Program <Icon name="arrow" size={18} /></a>
              <a href="#gallery" onClick={() => navigate('gallery')} className={`${button} border border-[#a2aebf] bg-navy/60 text-white hover:bg-navy`}>Photo Gallery</a>
            </div>
          </div>
          <div className="absolute right-7 bottom-6 hidden items-center gap-2.5 bg-navy/90 px-3 py-2 text-sm font-semibold text-ivory lg:flex xl:right-14"><span className="size-1.5 bg-gold" /> Parkview NJROTC Color Guard</div>
        </section>

        <section id="about" className="scroll-mt-5 bg-ivory py-14 sm:py-[68px]">
          <div className={wrap}>
            <Eyebrow>Our mission</Eyebrow>
            <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_.73fr] lg:items-end lg:gap-12">
              <h2 tabIndex={-1} className="font-display text-[clamp(2.65rem,6vw,4rem)] leading-none font-bold uppercase">More than a uniform.</h2>
              <p className="max-w-lg text-base leading-relaxed text-slate">Parkview’s Navy Junior Reserve Officers Training Corps is a high school pathway that develops skills for life. There’s no obligation to join the military.</p>
            </div>
            <div className="mt-8 grid gap-3 md:grid-cols-3 md:gap-5">
              {pillars.map(({ icon, title, copy }) => <article key={title} className="flex items-start gap-4 border border-line bg-[#fffcf6] p-5 xl:p-6">
                <div className="grid size-11 shrink-0 place-items-center bg-[#f4e7e9] text-burgundy"><Icon name={icon} size={25} /></div>
                <div><h3 className="font-display text-[27px] leading-none font-bold uppercase">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate">{copy}</p></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="teams" className="scroll-mt-5 border-y border-line bg-[#eee9df] py-14 sm:py-[68px]">
          <div className={wrap}>
            <Eyebrow>Find your team</Eyebrow>
            <h2 tabIndex={-1} className="mt-3 font-display text-[clamp(2.65rem,6vw,4rem)] leading-none font-bold uppercase">Teams &amp; activities</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {teams.map(team => <article key={team.title} className="overflow-hidden border border-line bg-ivory">
                <Photo name={team.image} alt={team.alt} className="aspect-[16/10] w-full object-cover" />
                <div className="p-5"><h3 className="font-display text-3xl leading-none font-bold uppercase">{team.title}</h3><p className="mt-2 text-base leading-relaxed text-slate">{team.copy}</p></div>
              </article>)}
            </div>
            <a href={`${legacy}/teams-and-activities`} className={`${button} mt-6 border border-burgundy text-burgundy hover:bg-[#f4e7e9]`}>See all teams and activities <Icon name="external" size={17} /></a>
          </div>
        </section>

        <section id="resources" className="scroll-mt-5 bg-ivory py-14 sm:py-[68px]">
          <div className={wrap}>
            <Eyebrow>For cadets</Eyebrow>
            <h2 tabIndex={-1} className="mt-3 font-display text-[clamp(2.65rem,6vw,4rem)] leading-none font-bold uppercase">Cadet resources</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate">Browse study guides, uniform references, and information about Parkview NJROTC.</p>
            <div className="mt-7 grid items-start gap-4 md:grid-cols-3">
              {resourceGroups.map(group => <section key={group.title} className="border border-line bg-[#fffcf6]">
                <h3 className="border-b border-line px-4 py-4 font-display text-2xl leading-none font-bold uppercase">{group.title}</h3>
                <ul>
                  {group.pages.map(page => <li key={page.slug} className="border-b border-line last:border-0">
                    <a href={resourceHref(page.slug)} className="flex min-h-12 items-center justify-between gap-3 px-4 py-2 text-sm font-bold hover:bg-[#eee9df] hover:text-burgundy">{page.title}<Icon name="arrow" size={17} /></a>
                  </li>)}
                </ul>
              </section>)}
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-5 border-t border-white/10 bg-navy py-14 text-ivory sm:py-[68px]">
          <div className={wrap}>
            <Eyebrow light>From the photo album</Eyebrow>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <h2 tabIndex={-1} className="font-display text-[clamp(2.65rem,6vw,4rem)] leading-none font-bold uppercase">Cadets in action</h2>
              <a href={album} className={`${button} border border-gold text-gold hover:bg-gold hover:text-navy`}>View full album <Icon name="external" size={17} /></a>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {photos.map(photo => <Photo key={photo.image} name={photo.image} alt={photo.alt} className="aspect-[4/3] w-full object-cover" />)}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-5 bg-ivory py-14 sm:py-[68px]">
          <div className={`${wrap} grid items-start gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-10`}>
            <div><Eyebrow>Get involved</Eyebrow><h2 tabIndex={-1} className="mt-3 font-display text-[clamp(2.65rem,6vw,4rem)] leading-none font-bold uppercase">Join Parkview NJROTC</h2><p className="mt-4 max-w-md text-base leading-relaxed text-slate">Interested in joining? Ask a Naval Science instructor about the program and how to enroll.</p><address className="mt-5 text-base leading-relaxed not-italic text-slate">2501 John Barrow Rd, Little Rock, AR 72204<br /><a href="tel:+15014472300" className="inline-flex min-h-11 items-center font-bold text-burgundy underline underline-offset-4">(501) 447-2300</a></address></div>
            <div className="grid gap-3">
              {instructors.map(instructor => <article key={instructor.name} className="flex items-center gap-4 border border-line bg-[#fffcf6] p-3 sm:p-4">
                <Photo name={instructor.image} alt={instructor.name} className="aspect-[4/5] w-16 shrink-0 object-cover object-top sm:w-20" />
                <div className="min-w-0"><p className="text-sm font-medium text-slate">{instructor.role}</p><h3 className="mt-0.5 font-display text-[25px] leading-tight font-bold">{instructor.name}</h3><a className="inline-flex min-h-11 items-center text-sm font-bold break-all text-burgundy underline underline-offset-4" href={`mailto:${instructor.email}`}>{instructor.email}</a></div>
              </article>)}
            </div>
          </div>
        </section>
        </>}
      </main>

      <footer className="border-t-4 border-gold bg-[#0d192b] py-7 text-ivory">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4`}><Brand light /><span className="text-sm text-[#d6dbe5]">© {new Date().getFullYear()} Parkview NJROTC · Little Rock, Arkansas</span></div>
      </footer>
    </div>
  )
}
