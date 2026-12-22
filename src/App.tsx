import { Fragment, useState, type CSSProperties } from 'react'
import { drinkSections, foodSections, palettes, type MenuItem, type MenuSection, type Photo } from './menu'

const gutters = 'mx-auto w-full max-w-[1280px] px-5 sm:px-9 lg:px-[72px]'
const button = 'inline-flex min-h-11 items-center rounded-full px-[23px] text-[16px] leading-[19.2px] text-[#fff9ef] transition-colors'
const phone = 'tel:+16283634994'
const cat = '3398fff0693717c1.png'
const path = (file: string) => `/assets/${file}`

function Picture({ file, className, style, alt = '', fallback }: {
  file: string
  className?: string
  style?: CSSProperties
  alt?: string
  fallback?: string
}) {
  const [failed, setFailed] = useState(false)
  if (failed && fallback) {
    return <span className={`${className ?? ''} grid place-items-center bg-[#fffcf7] p-1 text-center text-sm leading-tight`} style={style}>{fallback}</span>
  }
  if (failed) return null
  return <img className={className} style={style} src={path(file)} alt={alt} onError={() => setFailed(true)} />
}

function Hero() {
  return (
    <section className={`${gutters} grid items-center gap-8 pt-8 pb-14 md:grid-cols-[minmax(0,510fr)_minmax(0,588fr)] lg:gap-[38px]`}>
      <div className="flex flex-col items-start gap-[19px]">
        <h1 className="font-display text-[clamp(44px,6.95vw,89px)] leading-[0.944] font-semibold tracking-[-2px]">
          Better with <span className="block text-berry">Bloom Tea.</span>
        </h1>
        <p className="max-w-[410px] text-[19px] leading-[29px] text-copy">
          Flavors bloomed with freshly brewed tea and real ingredients.
        </p>
        <div className="flex flex-wrap items-center gap-x-[22px] gap-y-2">
          <a className={`${button} font-bold bg-ink hover:bg-[#51273e]`} href="#menu">View menu&nbsp; ↓</a>
          <a className={`${button} font-bold bg-berry hover:bg-[#7c2c64]`} href={phone} aria-label="Order Now by phone">Order Now</a>
        </div>
      </div>
      <div className="relative aspect-[588/444] w-full max-w-[588px] overflow-hidden rounded-[32px] bg-[#ffb9cc] [container-type:inline-size]">
        <div className="absolute top-0 left-0 h-[444px] w-[588px] origin-top-left [transform:scale(calc(100cqw/588px))]">
          <Picture file="acb96917abb36af1.svg" className="absolute top-0 left-0 max-w-none" />
          <Picture file="677f0c797e7862cf.svg" className="absolute top-[7.21%] left-[17.52%] max-w-none" />
          <Picture file="0806e689e3f6adb3.svg" className="absolute top-[84.46%] left-[22.45%] max-w-none" />
          <Picture file="b5b0812eab783bfc.svg" className="absolute top-[21.73%] left-[12.84%] max-w-none" />
          <Picture file={cat} alt="Illustrated cat holding a cup of bubble tea" fallback="Bloom Tea" className="absolute top-[10px] right-[16.58%] left-[17.09%] aspect-[238/246] w-[66.33%] border border-black object-cover" />
        </div>
      </div>
    </section>
  )
}

function Ribbon({ words }: { words: string[] }) {
  return (
    <div className="bg-ink text-[#fff9ef]">
      <ul className={`${gutters} grid min-h-[50px] grid-cols-2 items-center gap-x-3 gap-y-2 py-4 text-center text-[13px] leading-[18px] font-bold tracking-[1.2px] md:flex md:justify-between lg:px-20`}>
        {words.map((word, index) => (
          <Fragment key={word}>
            {index > 0 && <li aria-hidden="true" className="hidden md:block">✦</li>}
            <li>{word}</li>
          </Fragment>
        ))}
      </ul>
    </div>
  )
}

function PhotoLayer({ photo, fallback }: { photo: Photo; fallback: string }) {
  const [file, left, top, width, height, flip] = photo
  return (
    <Picture
      file={file}
      fallback={fallback}
      className="absolute max-w-none object-cover"
      style={{ left, top, width, height, transform: flip ? 'scaleX(-1)' : undefined }}
    />
  )
}

const vectorPositions = ['top-[84%] left-[22%]', 'top-[14%] left-[14.5%]', 'top-[28%] left-[17.5%]']

function Sticker({ item, shift }: { item: MenuItem; shift: number }) {
  return (
    <div className={`absolute top-1/2 size-[200px] -translate-x-1/2 -translate-y-1/2 ${item.open ? '' : 'overflow-hidden'}`} style={{ left: `calc(50% + ${shift}px)` }}>
      {item.open ? (
        <Picture file="d61bfa304a8a5e2b.svg" className="absolute top-0 left-0 max-w-none" />
      ) : palettes[item.palette].vectors.map((file, index) => (
        <Picture file={file} key={file} className={`absolute max-w-none ${vectorPositions[index]}`} />
      ))}
      {item.photos.map((photo, index) => <PhotoLayer key={index} photo={photo} fallback={item.name} />)}
    </div>
  )
}

function MenuCard({ item, shift }: { item: MenuItem; shift: number }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#e7d5cc] bg-paper" style={{ minHeight: item.height ?? 368 }}>
      <div className="relative h-[206px] shrink-0 overflow-hidden" style={{ backgroundColor: palettes[item.base?.palette ?? item.palette].color }}>
        {item.base ? (
          <>
            <Sticker item={item.base} shift={0.33} />
            <div className="absolute inset-y-px right-0 overflow-hidden" style={{ left: item.offset, backgroundColor: palettes[item.palette].color }}>
              <Sticker item={item} shift={0.33} />
            </div>
          </>
        ) : <Sticker item={item} shift={shift} />}
      </div>
      <div className="px-4 pt-[19px] pb-5 sm:px-[21px]">
        <div className="flex min-h-[70px] items-center justify-between gap-2">
          <h3 className="max-w-[230px] font-display text-[26px] leading-[31.2px] font-semibold">{item.name}</h3>
          <p className="shrink-0 text-[20px] leading-[18px] font-bold text-[#837a7f]">{item.price}</p>
        </div>
        {item.recommended && (
          <p className="mt-2 flex h-10 w-[161px] items-center justify-center rounded-full bg-[#7c2c64] text-[15px] leading-[18px] font-bold text-white">Recommended</p>
        )}
      </div>
    </article>
  )
}

function MenuGroup({ section }: { section: MenuSection }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className={section.roomy ? 'lg:min-h-[651px]' : section.id === 'sweet' ? 'lg:min-h-[626px]' : undefined}
      style={section.background ? { backgroundImage: `linear-gradient(to bottom, ${section.background})` } : undefined}
    >
      <div className={`${gutters} pt-12 pb-14 lg:pt-16 lg:pb-[72px]`}>
        <header className="mb-[30px] flex flex-col items-center gap-2 text-center">
          {section.eyebrow && <p className="font-heavy text-[24px] leading-[17px] font-black tracking-[1.8px] text-berry">{section.eyebrow}</p>}
          <h2 id={`${section.id}-title`} className="font-display text-[clamp(38px,5vw,54px)] leading-[1.074] font-semibold tracking-[-1px]">{section.title}</h2>
          <p className="text-[17px] leading-[25px] text-copy">{section.description}</p>
        </header>
        <div className="grid grid-cols-1 items-start gap-x-5 gap-y-[30px] sm:grid-cols-2 lg:grid-cols-3">
          {section.items.map(item => <MenuCard key={item.name} item={item} shift={section.shift ?? 0.33} />)}
        </div>
      </div>
    </section>
  )
}

function ShopDetails() {
  return (
    <section id="about" aria-labelledby="about-title" className={`${gutters} py-12 lg:py-16`}>
      <div className="grid items-center gap-6 rounded-[28px] bg-[#ffe2ec] px-5 py-[34px] sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,384px)] lg:gap-14">
        <div className="flex flex-col items-start gap-3">
          <p className="text-xs leading-[17px] font-bold tracking-[1.6px] text-berry">ABOUT US</p>
          <h2 id="about-title" className="font-display text-[clamp(36px,4.4vw,48px)] leading-[1.083] font-semibold tracking-[-0.8px]">Better with Bloom Tea.</h2>
          <p className="max-w-[510px] text-[17px] leading-[26px] text-copy">
            We started Bloom Tea to mix homemade flavors with tradition. We brew high-quality tea, prepare real ingredients, and cook our pearls fresh throughout the day.
          </p>
        </div>
        <div className="flex flex-col items-start gap-2.5 rounded-[20px] bg-paper px-5 py-[22px] sm:px-6">
          <p className="text-xs leading-[17px] font-bold tracking-[1.5px] text-berry">IN-STORE HOURS</p>
          <a className="font-display text-[27px] leading-8 font-semibold hover:underline" href="https://www.google.com/maps/search/?api=1&query=2665+Geneva+Ave+Daly+City+CA+94014">2665 Geneva Ave, Daly City, CA 94014</a>
          <dl className="w-full text-[15px] leading-[18px]">
            <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
              <dt className="text-copy">Monday–Sunday</dt>
              <dd className="font-bold">11:30am - 8:30pm</dd>
            </div>
            <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3">
              <dt className="text-copy">Call Us</dt>
              <dd><a className="inline-flex min-h-11 items-center font-bold hover:underline" href={phone}>(628) 363-4994</a></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-cream text-ink">
      <header className={`${gutters} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-[17px]`}>
        <a className="flex min-h-11 items-center gap-[9px]" href="#top">
          <Picture file={cat} className="h-[38px] w-[36.764px] object-contain" />
          <span className="font-display text-[28px] leading-[30px] font-semibold tracking-[-0.5px]">Bloom Tea</span>
        </a>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-x-5 sm:gap-x-9">
          {[['Menu', '#menu'], ['About Us', '#about'], ['Order Now', phone]].map(([label, href]) => (
            <a className="inline-flex min-h-11 items-center text-[15px] leading-[18px] font-bold hover:text-berry" key={label} href={href} aria-label={href === phone ? 'Order Now by phone' : undefined}>{label}</a>
          ))}
        </nav>
      </header>
      <main>
        <Hero />
        <Ribbon words={['FRESHLY BREWED', 'REAL INGREDIENTS', 'SWEETENED YOUR WAY', 'GOOD TO THE LAST PEARL']} />
        {drinkSections.map(section => <MenuGroup key={section.id} section={section} />)}
        <Ribbon words={['READY HOT', 'FLUFFY RICE', 'SAVORY SNACKS', 'SWEET DESSERTS']} />
        {foodSections.map(section => <MenuGroup key={section.id} section={section} />)}
        <ShopDetails />
      </main>
      <footer className="bg-ink text-[#fff9ef]">
        <div className={`${gutters} flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-[22px]`}>
          <p className="font-display text-[25px] leading-7 font-semibold">Bloom Tea</p>
          <p className="text-sm leading-5">Made for tea breaks and catch-ups.</p>
          <p className="text-sm leading-5 font-bold">@bloomtea</p>
        </div>
      </footer>
    </div>
  )
}
