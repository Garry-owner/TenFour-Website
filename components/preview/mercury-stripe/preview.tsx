'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { getCopy } from '@/lib/copy'
import { TRADE_SCRIPTS } from '@/lib/admin/templates'
import styles from './preview.module.css'

const copy = getCopy('en')

const plumbing = TRADE_SCRIPTS.find((item) => item.trade === 'Plumbing')
const exampleText = (
  plumbing?.greeting ?? 'Hi, this is Roger with {business}. We missed your call. What is going on?'
).replace('{business}', 'your business')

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

function Logo({ variant }: { variant: 'light' | 'dark' }) {
  const src = variant === 'light' ? '/tenfour-lockup-white.svg' : '/tenfour-lockup.svg'
  return (
    <span className={styles.brandLockup}>
      <img src={src} alt="" className={styles.brandMark} />
      <img src={src} alt="" className={styles.brandWord} />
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

function LitStep({ index, title, body }: { index: number; title: string; body: string }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.dataset.lit = 'true'
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.dataset.lit = 'true'
          observer.disconnect()
        }
      },
      { threshold: 0.55 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <li>
      <article ref={ref} className={styles.step}>
        <span className={styles.stepNum}>{String(index + 1).padStart(2, '0')}</span>
        <h3>{title}</h3>
        <p>{body}</p>
      </article>
    </li>
  )
}

function LossEstimate() {
  const [calls, setCalls] = useState(3)
  const [job, setJob] = useState(1500)
  const yearly = Math.round(calls * 52 * job)
  const shown = useCountUp(yearly)
  return (
    <section id="estimate" className={styles.section} aria-labelledby="estimate-title">
      <div className={styles.sectionInner}>
        <p className={styles.eyebrow}>Estimate</p>
        <h2 id="estimate-title">What missed calls could cost</h2>
        <p className={styles.sectionLede}>
          Move the sliders. This is an estimate from your numbers, not a promise and not a study.
        </p>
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
            max={20}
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
            min={200}
            max={8000}
            step={50}
            value={job}
            onChange={(event) => setJob(Number(event.target.value))}
          />
        </div>
        <p className={styles.bigLoss}>${shown.toLocaleString('en-US')}</p>
        <p className={styles.estimateNote}>
          Estimated loss per year if each missed call were one lost job at that value. Your real close rate will be different.
        </p>
      </div>
    </section>
  )
}

function ComparePhones() {
  return (
    <section id="compare" className={styles.section} aria-labelledby="compare-title">
      <div className={styles.sectionInner}>
        <p className={styles.eyebrow}>The difference</p>
        <h2 id="compare-title">Without Roger, and with a text back</h2>
        <p className={styles.sectionLede}>
          Roger never answers the call. On the right, his text shows up in seconds.
        </p>
        <div className={styles.pair}>
          <article className={styles.mini}>
            <p className={styles.pairLabel}>Without Roger</p>
            <div className={styles.miniScreen}>
              <div className={styles.missed}>
                <span className={styles.missedIcon}><PhoneIcon /></span>
                <div className={styles.missedCopy}>
                  <span className={styles.kicker}>Missed call</span>
                  <strong>Not answered</strong>
                  <span className={styles.sub}>Caller hangs up</span>
                </div>
              </div>
              <div className={styles.missed}>
                <span className={styles.missedIcon}><PhoneIcon /></span>
                <div className={styles.missedCopy}>
                  <span className={styles.kicker}>Next</span>
                  <strong>Calls a competitor</strong>
                  <span className={styles.sub}>The lead is gone</span>
                </div>
              </div>
            </div>
          </article>
          <article className={styles.mini}>
            <p className={styles.pairLabel}>With Roger</p>
            <div className={styles.miniScreen}>
              <div className={styles.missed}>
                <span className={styles.missedIcon}><PhoneIcon /></span>
                <div className={styles.missedCopy}>
                  <span className={styles.kicker}>Missed call</span>
                  <strong>Not answered</strong>
                  <span className={styles.sub}>Stays unanswered</span>
                </div>
              </div>
              <div className={`${styles.bubble} ${styles.bubbleShown}`}>
                <img src="/roger-avatar.png" alt="" width={32} height={32} className={styles.avatar} />
                <div className={styles.bubbleBody}>
                  <div className={styles.who}><span>Roger</span><span className={styles.when}>seconds</span></div>
                  <p className={styles.msg}>Hi, this is Roger with your business. We missed your call.</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

function AreaMap() {
  return (
    <section id="area" className={styles.section} aria-labelledby="area-title">
      <div className={styles.sectionInner}>
        <p className={styles.eyebrow}>Where we work</p>
        <h2 id="area-title">North Texas, from Terrell</h2>
        <p className={styles.sectionLede}>Home service businesses across the DFW metroplex. Based in Terrell, Texas.</p>
        <svg className={styles.mapSvg} viewBox="0 0 420 250" role="img" aria-label="Simple map of North Texas with a glow over the DFW area and Terrell">
          <path
            fill="#17181a"
            stroke="rgba(245,245,245,0.28)"
            strokeWidth="1.5"
            d="M48 78 L128 42 L214 36 L308 52 L372 86 L358 142 L300 186 L214 214 L132 196 L62 154 Z"
          />
          <ellipse cx="248" cy="118" rx="92" ry="58" fill="#ff6b1a" opacity="0.28" />
          <ellipse cx="248" cy="118" rx="54" ry="34" fill="#ff9a4d" opacity="0.35" />
          <text x="188" y="114" fill="#f5f5f5" fontSize="14" fontWeight="600">DFW</text>
          <text x="286" y="132" fill="#ff9a4d" fontSize="13" fontWeight="600">Terrell</text>
        </svg>
      </div>
    </section>
  )
}

export function PreviewHome() {
  const tiltRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = tiltRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      const passed = Math.min(Math.max(-node.getBoundingClientRect().top / 520, 0), 1)
      node.style.transform = `rotateX(${(8 - passed * 14).toFixed(2)}deg) rotateY(${(-8 + passed * 16).toFixed(2)}deg)`
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#content">
        {copy.chrome.skip}
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/preview/mercury-stripe" className={styles.brand} aria-label="TenFour Systems preview">
            <Logo variant="light" />
            <span className={styles.previewTag}>Preview</span>
          </Link>

          <nav className={styles.nav} aria-label={copy.chrome.navigate}>
            <a href="#how">How it works</a>
            <a href="#why">Missed calls</a>
            <a href="#pricing">Pricing</a>
          </nav>

          {phoneCard ? (
            <a className={styles.headerTalk} href={phoneCard.href}>
              Talk
            </a>
          ) : null}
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
                <a className={styles.primary} href="#pricing">
                  See pricing
                </a>
                {phoneCard ? (
                  <a className={styles.secondary} href={phoneCard.href}>
                    Talk to TenFour
                  </a>
                ) : null}
              </div>
            </div>

            <div className={styles.phoneCol}>
              <div id="hero-phone" ref={tiltRef} className={styles.phoneTilt}>
              <div className={styles.deviceFloat}>
                <div className={styles.device}>
                  <div
                    className={styles.screen}
                    role="img"
                    aria-label={`Example on the caller's phone. Missed call, not answered. Then a text from Roger: ${exampleText}`}
                  >
                    <div className={styles.status} aria-hidden="true">
                      <span>9:14</span>
                      <span className={styles.island} />
                      <span>PM</span>
                    </div>

                    <div className={styles.missed} aria-hidden="true">
                      <span className={styles.missedIcon}>
                        <PhoneIcon />
                      </span>
                      <div className={styles.missedCopy}>
                        <span className={styles.kickerRow}>
                          <span className={styles.kicker}>Missed call</span>
                          <span className={styles.when}>now</span>
                        </span>
                        <strong>Your business</strong>
                        <span className={styles.sub}>Not answered</span>
                      </div>
                    </div>

                    <div className={styles.bubble} aria-hidden="true">
                      <img src="/roger-avatar.png" alt="" width={36} height={36} className={`${styles.avatar} ${styles.pulseRing}`} />
                      <div className={styles.bubbleBody}>
                        <div className={styles.who}>
                          <span>Roger</span>
                          <span className={styles.when}>now</span>
                        </div>
                        <p className={styles.msg}>{exampleText}</p>
                      </div>
                    </div>

                    <p className={styles.exampleTag} aria-hidden="true">
                      Example · caller&apos;s phone
                    </p>
                    <span className={styles.homeBar} aria-hidden="true" />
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

            <ol className={styles.steps}>
              {copy.steps.items.map((item, index) => (
                <LitStep key={item.title} index={index} title={item.title} body={item.body} />
              ))}
            </ol>

            <Reveal>
              <aside id="roger" className={styles.roger}>
                <img src="/roger-avatar.png" alt={copy.roger.alt} width={96} height={96} className={styles.rogerPhoto} />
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
        <AreaMap />

        <section id="why" className={styles.section} aria-labelledby="why-title">
          <div className={styles.sectionInner}>
            <Reveal>
              <p className={styles.eyebrow}>{copy.problem.eyebrow}</p>
              <h2 id="why-title">{copy.problem.title}</h2>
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
              <img src="/tenfour-lockup.svg" alt="" width={88} height={92} className={styles.pricingLockup} />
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
                        {plan.cta}
                      </Link>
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
              <Link className={styles.primary} href="/contact">
                {copy.cta.book}
              </Link>
              {phoneCard ? (
                <a className={styles.secondary} href={phoneCard.href}>
                  Talk to TenFour
                </a>
              ) : null}
            </div>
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
        <img src="/tenfour-lockup-white.svg" alt={copy.chrome.logoAlt} width={120} height={126} className={styles.footerLockup} />
        <p>
          Design preview. The live homepage is unchanged.
          {placeCard ? ` ${placeCard.value}.` : null}
        </p>
        <p className={styles.footerLinks}>
          <Link href="/privacy">{copy.chrome.privacy}</Link>
          <Link href="/terms">{copy.chrome.terms}</Link>
        </p>
      </footer>
    </div>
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
