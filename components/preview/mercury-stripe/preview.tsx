'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { getCopy } from '@/lib/copy'
import { ThemeToggle } from '@/components/theme-toggle'
import styles from './preview.module.css'
import { TexasServiceMap } from './texas-map'

const copy = getCopy('en')

const ROGER_TRADES = [
  { name: 'Your Roofing Co.', ask: 'Is it a leak, storm damage, or a new roof?' },
  { name: 'Your HVAC Co.', ask: 'Is it no AC, no heat, or a tune up?' },
  { name: 'Your Plumbing Co.', ask: 'Is there a leak, a clog, or no water?' },
  { name: 'Your Electric Co.', ask: 'Is it a power outage, a breaker, or a new install?' },
]

function rogerMessage(trade: (typeof ROGER_TRADES)[number]) {
  return `Hi, this is Roger with ${trade.name} Sorry we missed your call. ${trade.ask}`
}

function useRogerTrade() {
  const plumbing = ROGER_TRADES.findIndex((trade) => trade.name === 'Your Plumbing Co.')
  const [index, setIndex] = useState(plumbing)
  const [visible, setVisible] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduced(media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    if (reduced) return
    let fade = 0
    const timer = window.setInterval(() => {
      setVisible(false)
      fade = window.setTimeout(() => {
        setIndex((current) => (current + 1) % ROGER_TRADES.length)
        setVisible(true)
      }, 350)
    }, 3000)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(fade)
    }
  }, [reduced])

  const shown = reduced ? plumbing : index
  const on = reduced || visible
  return { shown, on }
}

function TradeName({ shown, on }: { shown: number; on: boolean }) {
  return (
    <span className={styles.nameStage}>
      {ROGER_TRADES.map((trade, i) => (
        <strong key={trade.name} data-on={on && i === shown ? 'true' : 'false'} aria-hidden={i !== shown}>
          {trade.name}
        </strong>
      ))}
    </span>
  )
}

function TradeMessage({ shown, on }: { shown: number; on: boolean }) {
  return (
    <span className={styles.msgStage}>
      {ROGER_TRADES.map((trade, i) => (
        <p key={trade.name} className={styles.msg} data-on={on && i === shown ? 'true' : 'false'} aria-hidden={i !== shown}>
          {rogerMessage(trade)}
        </p>
      ))}
    </span>
  )
}

const phoneCard = copy.contact.cards.find((card) => card.label === 'Phone')
const emailCard = copy.contact.cards.find((card) => card.label === 'Email')
const placeCard = copy.contact.cards.find((card) => card.label === 'Based in')

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.dataset.in = 'true'
      return
    }
    node.dataset.arm = 'true'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.dataset.in = 'true'
          observer.disconnect()
        }
      },
      { threshold: 0.16 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={className ? `${styles.reveal} ${className}` : styles.reveal} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function LogoMark({ src }: { src: string }) {
  return (
    <span className={styles.brandLockup}>
      <img src={src} alt="" className={styles.brandMark} />
      <img src={src} alt="TenFour Systems logo" className={styles.brandWord} />
    </span>
  )
}

function useCountUp(target: number) {
  const [shown, setShown] = useState(target)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(target)
      return
    }
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 800)
      const eased = 1 - (1 - progress) ** 3
      setShown(Math.round(target * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target])
  return shown
}

function StepTrack({ items }: { items: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }
    let frame = 0
    const update = () => {
      const rect = node.getBoundingClientRect()
      const start = window.innerHeight * 0.62
      const range = Math.max(rect.height * 0.78, 1)
      setProgress(Math.min(1, Math.max(0, (start - rect.top) / range)))
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <ol className={styles.track} ref={ref}>
      <span className={styles.trackRail} aria-hidden="true" />
      <span className={styles.trackFill} aria-hidden="true" style={{ transform: `scaleY(${progress})` }} />
      {items.map((item, index) => {
        const mark = items.length <= 1 ? 0 : index / (items.length - 1)
        const on = progress + 0.02 >= mark
        return (
          <li key={item.title} className={on ? styles.trackOn : undefined}>
            <span className={styles.trackDot}>{index + 1}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

const TRADE_STARTS = [
  { id: 'Roofing', calls: 2, close: 25, job: 10000, max: 30000 },
  { id: 'HVAC', calls: 5, close: 33, job: 1500, max: 15000 },
  { id: 'Plumbing', calls: 5, close: 33, job: 500, max: 10000 },
  { id: 'Electrical', calls: 5, close: 33, job: 600, max: 10000 },
  { id: 'Other', calls: 5, close: 33, job: 500, max: 10000 },
] as const

function StickyClaim() {
  const [hide, setHide] = useState(false)

  useEffect(() => {
    const targets = ['#pricing', '#start']
      .map((id) => document.querySelector(id))
      .filter((node): node is Element => Boolean(node))
    if (!targets.length) return
    const seen = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) seen.add(entry.target)
          else seen.delete(entry.target)
        }
        setHide(seen.size > 0)
      },
      { threshold: 0.15 },
    )
    for (const target of targets) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={hide ? `${styles.stickyCta} ${styles.stickyCtaHidden}` : styles.stickyCta}>
      <Link href="/contact">Claim a founding spot</Link>
    </div>
  )
}

function LossEstimate() {
  const [tradeId, setTradeId] = useState<(typeof TRADE_STARTS)[number]['id']>('Roofing')
  const trade = TRADE_STARTS.find((item) => item.id === tradeId) ?? TRADE_STARTS[0]
  const [calls, setCalls] = useState<number>(trade.calls)
  const [job, setJob] = useState<number>(trade.job)
  const [close, setClose] = useState<number>(trade.close)
  const yearly = Math.round(calls * (close / 100) * job * 52)
  const shown = useCountUp(yearly)
  const oneIn = Math.max(1, Math.round(100 / close))

  function pickTrade(next: (typeof TRADE_STARTS)[number]) {
    setTradeId(next.id)
    setCalls(next.calls)
    setClose(next.close)
    setJob(next.job)
  }

  return (
    <section id="estimate" className={styles.section} aria-labelledby="estimate-title">
      <div className={styles.sectionInner}>
        <p className={styles.eyebrow}>Estimate</p>
        <h2 id="estimate-title">What missed calls could cost</h2>
        <p className={styles.sectionLede}>
          Pick a trade for a starting job value, then adjust the sliders. These are starting points, not stats.
        </p>
        <div className={styles.chips} role="group" aria-label="Trade">
          {TRADE_STARTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === tradeId ? `${styles.chip} ${styles.chipOn}` : styles.chip}
              aria-pressed={item.id === tradeId}
              onClick={() => pickTrade(item)}
            >
              {item.id}
            </button>
          ))}
        </div>
        <div className={styles.sliderRow}>
          <div className={styles.sliderHead}>
            <label htmlFor="missed-calls">Missed calls per week</label>
            <output htmlFor="missed-calls">{calls}</output>
          </div>
          <input
            id="missed-calls"
            className={styles.slider}
            type="range"
            min={1}
            max={30}
            value={calls}
            onChange={(event) => setCalls(Number(event.target.value))}
          />
        </div>
        <div className={styles.sliderRow}>
          <div className={styles.sliderHead}>
            <label htmlFor="job-value">Average job value</label>
            <output htmlFor="job-value">${job.toLocaleString('en-US')}</output>
          </div>
          <input
            id="job-value"
            className={styles.slider}
            type="range"
            min={100}
            max={trade.max}
            step={100}
            value={Math.min(job, trade.max)}
            onChange={(event) => setJob(Number(event.target.value))}
          />
        </div>
        <div className={styles.sliderRow}>
          <div className={styles.sliderHead}>
            <label htmlFor="close-rate">Jobs you&apos;d close</label>
            <output htmlFor="close-rate">{close}% · 1 in {oneIn}</output>
          </div>
          <input
            id="close-rate"
            className={styles.slider}
            type="range"
            min={5}
            max={80}
            value={close}
            onChange={(event) => setClose(Number(event.target.value))}
          />
        </div>
        <p className={styles.bigLoss}>${shown.toLocaleString('en-US')}</p>
        <Link id="estimate-cta" className={`${styles.primary} ${styles.estimateCta}`} href="/contact">
          Stop losing that money. Claim your spot.
        </Link>
        <p className={styles.estimateNote}>
          Estimated loss per year from these inputs: missed calls each week, times the share you&apos;d close, times job value, times 52. An estimate, not a promise.
        </p>
      </div>
    </section>
  )
}

function ComparePhones() {
  return (
    <section id="compare" className={`${styles.section} ${styles.compare}`} aria-labelledby="compare-title">
      <div className={styles.sectionInner}>
        <p className={styles.eyebrow}>The difference</p>
        <h2 id="compare-title">Same missed call. Two different endings.</h2>
        <p className={styles.sectionLede}>
          Without Roger, the lead walks. With Roger, a text shows up in seconds.
        </p>
        <div className={styles.pair}>
          <article className={styles.mini}>
            <p className={styles.pairLabel}>Without Roger</p>
            <div className={styles.device}>
              <span className={styles.sideBtn} aria-hidden="true" />
              <span className={`${styles.sideBtn} ${styles.sidePower}`} aria-hidden="true" />
              <div className={styles.miniScreen}>
              <span className={styles.punch} aria-hidden="true" />
              <StatusBar />
              <div className={styles.missed}>
                <span className={styles.missedIcon}><PhoneIcon /></span>
                <div className={styles.missedCopy}>
                  <span className={styles.kicker}>Missed call</span>
                  <strong>Not answered</strong>
                  <span className={styles.sub}>Stays unanswered</span>
                </div>
              </div>
              <div className={styles.missed}>
                <span className={styles.missedIcon}><LeaveIcon /></span>
                <div className={styles.missedCopy}>
                  <span className={styles.kicker}>Next</span>
                  <strong>Calls a competitor</strong>
                  <span className={styles.sub}>The lead is gone</span>
                </div>
              </div>
            </div>
            </div>
          </article>
          <article className={styles.mini}>
            <p className={styles.pairLabel}>With Roger</p>
            <div className={styles.device}>
              <span className={styles.sideBtn} aria-hidden="true" />
              <span className={`${styles.sideBtn} ${styles.sidePower}`} aria-hidden="true" />
              <div className={styles.miniScreen}>
              <span className={styles.punch} aria-hidden="true" />
              <StatusBar />
              <RogerPair hangup="Caller hangs up" />
            </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function PreviewHome() {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#content">
        {copy.chrome.skip}
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="TenFour Systems home">
            <span className={styles.logoLight}><LogoMark src="/tenfour-lockup.svg" /></span>
            <span className={styles.logoDark}><LogoMark src="/tenfour-lockup-white.svg" /></span>
          </Link>

          <nav className={styles.nav} aria-label={copy.chrome.navigate}>
            <a href="#how">How it works</a>
            <a href="#why">Missed calls</a>
            <a href="#pricing">Pricing</a>
          </nav>

          <div className={styles.headerTools}>
            <ThemeToggle />
            {phoneCard ? (
              <a className={styles.headerTalk} href={phoneCard.href}>
                Talk
              </a>
            ) : null}
          </div>
        </div>
      </header>

      <main id="content">
        <section className={styles.hero} aria-labelledby="promise">
          <div className={styles.orbs} aria-hidden="true">
            <span className={styles.orbA} />
            <span className={styles.orbB} />
            <span className={styles.orbC} />
            <span className={styles.shape} />
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.copy}>
              <p className={styles.eyebrow}>TenFour Systems · Terrell, Texas</p>
              <span className={styles.rule} aria-hidden="true" />
              <h1 id="promise">
                Miss the call.
                <br />
                <span className={styles.gradient}>Keep the lead.</span>
              </h1>
              <p className={styles.lede}>
                When you miss a call, Roger texts the caller back, asks a few questions, and sends the lead to you.
              </p>
              <div className={styles.actions}>
                <Link id="claim" className={styles.primary} href="/contact">
                  Claim 1 of 5 founding spots
                </Link>
                {phoneCard ? (
                  <a className={styles.secondary} href={phoneCard.href}>
                    Talk to TenFour
                  </a>
                ) : null}
              </div>
              <p className={styles.ctaHint}>Lock in founding pricing before Roger launches.</p>
            </div>

            <div className={styles.phoneCol}>
              <div id="hero-phone">
              <div className={styles.deviceFloat}>
                <div className={styles.device}>
                  <span className={styles.sideBtn} aria-hidden="true" />
                  <span className={`${styles.sideBtn} ${styles.sidePower}`} aria-hidden="true" />
                  <div
                    className={styles.screen}
                    role="img"
                    aria-label="Example on the caller's phone. A missed call, then a text from Roger for a sample roofing, HVAC, plumbing, or electric company."
                  >
                    <span className={styles.punch} aria-hidden="true" />
                    <StatusBar />

                    <RogerPair hangup="Not answered" hero />

                    <p className={styles.exampleTag} aria-hidden="true">
                      Example · caller&apos;s phone
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className={styles.section} aria-labelledby="how-title">
          <div className={styles.sectionInner}>
            <Reveal>
              <p className={styles.eyebrow}>{copy.steps.eyebrow}</p>
              <h2 id="how-title">{copy.steps.title}</h2>
              <p className={styles.sectionLede}>{copy.steps.description}</p>
            </Reveal>

            <StepTrack items={copy.steps.items} />

            <Reveal>
              <aside id="roger" className={styles.roger}>
                <img src="/roger-avatar.png" alt="Roger, who texts missed callers back for TenFour Systems" width={96} height={96} className={styles.rogerPhoto} loading="lazy" decoding="async" />
                <div className={styles.rogerCopy}>
                  <p className={styles.eyebrow}>Roger</p>
                  <p>{copy.roger.paragraphs[1]}</p>
                  <p className={styles.note}>
                    Roger doesn&apos;t answer calls, and he doesn&apos;t book jobs for you. He can text callers your booking link so they can grab a time on your calendar themselves.
                  </p>
                </div>
              </aside>
            </Reveal>

            <Reveal>
              <p className={styles.tradeLabel}>{copy.industries.eyebrow}</p>
              <ul className={styles.trades}>
                {copy.industries.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <ComparePhones />

        <section id="area" className={`${styles.section} ${styles.area}`} aria-labelledby="area-title">
          <div className={`${styles.sectionInner} ${styles.areaGrid}`}>
            <div>
              <p className={styles.eyebrow}>Where we work</p>
              <h2 id="area-title">Roger works across Texas</h2>
              <p className={styles.sectionLede}>
                Anywhere in Texas by phone or Zoom. In person across the DFW area.
              </p>
              <ul className={styles.legend}>
                <li>
                  <span className={styles.swatchState} aria-hidden="true" />
                  Roger works anywhere in Texas
                </li>
                <li>
                  <span className={styles.swatchCounty} aria-hidden="true" />
                  Meet in person
                </li>
              </ul>
              <p className={styles.mapNote}>
                Anywhere else in Texas, we set you up by phone or Zoom. Same setup, same price.
              </p>
            </div>
            <TexasServiceMap />
          </div>
        </section>

        <section id="why" className={`${styles.section} ${styles.why}`} aria-labelledby="why-title">
          <div className={styles.sectionInner}>
            <Reveal>
              <p className={styles.eyebrow}>{copy.problem.eyebrow}</p>
              <h2 id="why-title" className={styles.whyTitle}>
                <span className={styles.whyLine}>The phone rings after 5&nbsp;PM.</span>{' '}
                <span className={styles.whyLine}>Nobody answers.</span>{' '}
                <span className={styles.whyLine}>The job is gone.</span>
              </h2>
              <p className={styles.sectionLede}>{copy.problem.description}</p>
            </Reveal>

            <div className={styles.whyGrid}>
              {copy.problem.cards.map((card, index) => (
                <Reveal key={card.stat} delay={index * 80}>
                  <article className={styles.statCard}>
                    <p className={index === 0 ? styles.statAccent : styles.stat}>{card.stat}</p>
                    <h3>{card.label}</h3>
                    <p>{card.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <p className={styles.source}>
                {copy.problem.note}{' '}
                <a href={copy.problem.sourceUrl} target="_blank" rel="noreferrer">
                  {copy.problem.sourceLabel}
                </a>
              </p>
            </Reveal>
          </div>
        </section>

        <LossEstimate />

        <section id="pricing" className={`${styles.section} ${styles.light}`} aria-labelledby="pricing-title">
          <div className={styles.lightOrb} aria-hidden="true" />
          <div className={styles.sectionInner}>
            <Reveal className={styles.pricingHead}>
              <span className={styles.themeLogo}>
                <img src="/tenfour-lockup.svg" alt="TenFour Systems logo" width={88} height={92} className={`${styles.pricingLockup} ${styles.logoLight}`} loading="lazy" decoding="async" />
                <img src="/tenfour-lockup-white.svg" alt="" width={88} height={92} className={`${styles.pricingLockup} ${styles.logoDark}`} loading="lazy" decoding="async" />
              </span>
              <p className={styles.eyebrow}>{copy.pricing.eyebrow}</p>
              <h2 id="pricing-title">{copy.pricing.title}</h2>
              <p className={styles.sectionLede}>{copy.pricing.description}</p>
            </Reveal>

            <div className={styles.plans}>
              {copy.pricing.plans.map((plan, index) => {
                const featured = index === 1
                return (
                  <Reveal key={plan.name} delay={index * 70}>
                    <article className={featured ? `${styles.plan} ${styles.planFeatured}` : styles.plan}>
                      <p className={styles.tag}>{plan.tag}</p>
                      <h3 className={styles.planName}>{plan.name}</h3>
                      <p className={styles.price}>
                        <span>{plan.price}</span>
                        <span className={styles.cadence}>{plan.cadence}</span>
                      </p>
                      <p className={styles.setup}>{plan.setup}</p>
                      <p className={styles.blurb}>{plan.blurb}</p>
                      <Link className={featured ? styles.primary : styles.ghost} href="/contact">
                        Claim 1 of 5 founding spots
                      </Link>
                      {featured ? (
                        <p className={styles.ctaHint}>Lock in founding pricing before Roger launches.</p>
                      ) : null}
                      <ul className={styles.features}>
                        {plan.features.map((feature) => (
                          <li key={feature}>
                            <CheckIcon />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                )
              })}
            </div>

            <Reveal>
              <p className={styles.setupNote}>{copy.pricing.setupNote}</p>
              <div className={styles.notes}>
                <article>
                  <h3>{copy.pricing.overageTitle}</h3>
                  <p>{copy.pricing.overageBody}</p>
                </article>
                <article>
                  <h3>{copy.pricing.offerTitle}</h3>
                  <p>{copy.pricing.offerBody}</p>
                </article>
              </div>
              <p className={styles.contracts}>
                {copy.pricing.contracts}{' '}
                <Link href="/contact">{copy.pricing.questions}</Link>
              </p>
            </Reveal>
          </div>
        </section>

        <section id="start" className={styles.cta} aria-labelledby="cta-title">
          <div className={styles.orbs} aria-hidden="true">
            <span className={styles.orbA} />
            <span className={styles.orbB} />
          </div>
          <Reveal className={styles.ctaInner}>
            <p className={styles.eyebrow}>TenFour Systems</p>
            <h2 id="cta-title">{copy.about.ctaTitle}</h2>
            <p className={styles.sectionLede}>{copy.about.ctaSubtitle}</p>
            <div className={styles.actions}>
              <Link id="start-claim" className={styles.primary} href="/contact">
                Claim 1 of 5 founding spots
              </Link>
              {phoneCard ? (
                <a className={styles.secondary} href={phoneCard.href}>
                  Talk to TenFour
                </a>
              ) : null}
            </div>
            <p className={styles.ctaHint}>Lock in founding pricing before Roger launches.</p>
            <p className={styles.fine}>
              {phoneCard ? <a href={phoneCard.href}>{phoneCard.value}</a> : null}
              {phoneCard && emailCard ? <span aria-hidden="true"> · </span> : null}
              {emailCard ? <a href={emailCard.href}>{emailCard.value}</a> : null}
              {placeCard ? (
                <>
                  <span aria-hidden="true"> · </span>
                  {placeCard.value}
                </>
              ) : null}
            </p>
          </Reveal>
        </section>
      </main>

      <footer className={styles.footer}>
        <span className={styles.themeLogo}>
          <img src="/tenfour-lockup.svg" alt="TenFour Systems logo" width={120} height={126} className={`${styles.footerLockup} ${styles.logoLight}`} loading="lazy" decoding="async" />
          <img src="/tenfour-lockup-white.svg" alt="" width={120} height={126} className={`${styles.footerLockup} ${styles.logoDark}`} loading="lazy" decoding="async" />
        </span>
        <p>{placeCard ? `${placeCard.value}.` : null}</p>
        <p className={styles.footerLinks}>
          <Link href="/privacy">{copy.chrome.privacy}</Link>
          <Link href="/terms">{copy.chrome.terms}</Link>
        </p>
      </footer>
      <StickyClaim />
    </div>
  )
}

function RogerPair({ hangup, hero = false }: { hangup: string; hero?: boolean }) {
  const { shown, on } = useRogerTrade()
  return (
    <>
      <div className={styles.missed} aria-hidden={hero ? true : undefined}>
        <span className={styles.missedIcon}><PhoneIcon /></span>
        <div className={styles.missedCopy}>
          {hero ? (
            <span className={styles.kickerRow}>
              <span className={styles.kicker}>Missed call</span>
              <span className={styles.when}>now</span>
            </span>
          ) : (
            <span className={styles.kicker}>Missed call</span>
          )}
          <TradeName shown={shown} on={on} />
          <span className={styles.sub}>{hangup}</span>
        </div>
      </div>
      <div className={`${styles.bubble} ${hero ? '' : styles.bubbleShown}`} aria-hidden={hero ? true : undefined}>
        <img
          src="/roger-avatar.png"
          alt={hero ? '' : 'Roger, who texts missed callers back'}
          width={hero ? 36 : 32}
          height={hero ? 36 : 32}
          className={hero ? `${styles.avatar} ${styles.pulseRing}` : styles.avatar}
          loading={hero ? undefined : 'lazy'}
          decoding="async"
        />
        <div className={styles.bubbleBody}>
          <div className={styles.who}>
            <span>Roger</span>
            <span className={styles.when}>now</span>
          </div>
          <TradeMessage shown={shown} on={on} />
        </div>
      </div>
    </>
  )
}

function StatusBar() {
  return (
    <div className={styles.status} aria-hidden="true">
      <span>9:14</span>
      <span className={styles.statusIcons}>
        <svg viewBox="0 0 16 12" aria-hidden="true">
          <rect x="0" y="8" width="2.4" height="4" rx="0.4" fill="currentColor" />
          <rect x="3.6" y="6" width="2.4" height="6" rx="0.4" fill="currentColor" />
          <rect x="7.2" y="3.5" width="2.4" height="8.5" rx="0.4" fill="currentColor" />
          <rect x="10.8" y="1" width="2.4" height="11" rx="0.4" fill="currentColor" />
        </svg>
        <span className={styles.fiveG}>5G</span>
        <svg viewBox="0 0 18 12" aria-hidden="true">
          <rect x="0.6" y="1.2" width="14" height="9.6" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="15" y="3.6" width="1.6" height="4.8" rx="0.4" fill="currentColor" />
          <rect x="2" y="2.6" width="9.2" height="6.8" rx="0.6" fill="currentColor" />
        </svg>
      </span>
    </div>
  )
}

function LeaveIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="8" cy="5.2" r="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5.2 19.5v-4.6L7.2 12h2.4l1.2 2.2V19.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13.2 12.2h6.2M16.6 9.4 19.6 12.2l-3 2.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 3.8h2.4c.4 0 .7.3.8.7l.7 2.4a1 1 0 0 1-.4 1.1L9.2 9.1a10.4 10.4 0 0 0 5.7 5.7l1.1-1.3a1 1 0 0 1 1.1-.4l2.4.7c.4.1.7.4.7.8V17a2 2 0 0 1-2.2 2A14.2 14.2 0 0 1 5 6a2 2 0 0 1 2-2.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M15.2 4.2 19 8M19 4.2l-3.8 3.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.check}>
      <path d="M3.2 8.2 6.4 11.4 12.8 4.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
