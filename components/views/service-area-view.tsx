import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  CORE_TRADES,
  DFW_CITIES,
  LOCAL_AREAS,
  SERVICE_AREAS,
  areasByCity,
  cityPageSlug,
  type ServiceArea,
} from '@/app/service-areas/data'
import { SystemsCta, SystemsPageShell } from '@/components/home-systems/systems-chrome'
import { getCopy } from '@/lib/copy'
import { lp, type Locale } from '@/lib/locale'
import { englishMetadata, spanishMetadata } from '@/lib/seo'

export function serviceAreaMetadata(locale: Locale, area: ServiceArea): Metadata {
  const path = `/service-areas/${area.slug}`
  if (locale === 'es') {
    return spanishMetadata(
      path,
      `${area.tradeEs} en ${area.city}: texto por llamada perdida. TenFour Systems`,
      area.local ? `${area.titleEs}. ${area.local.howEs}` : area.blurbEs,
    )
  }
  return englishMetadata(
    path,
    `${area.trade} Missed Call Text Back in ${area.city}, TX. TenFour Systems`,
    area.local ? `${area.local.title}. ${area.local.how}` : area.blurb,
  )
}

export function serviceAreasIndexMetadata(locale: Locale): Metadata {
  const t = getCopy(locale).serviceArea
  return locale === 'es'
    ? spanishMetadata('/service-areas', t.indexMetaTitle, t.indexMetaDescription)
    : englishMetadata('/service-areas', t.indexMetaTitle, t.indexMetaDescription)
}

function areaLabel(locale: Locale, area: ServiceArea) {
  return locale === 'es' ? area.tradeEs : area.trade
}

export function ServiceAreaView({ locale, slug }: { locale: Locale; slug: string }) {
  const area = SERVICE_AREAS.find((item) => item.slug === slug)
  if (!area) notFound()
  const t = getCopy(locale).serviceArea
  const local = area.local

  const eyebrow = locale === 'es' ? area.eyebrowEs : `${area.trade} in ${area.city}, TX`
  const title =
    locale === 'es'
      ? area.titleEs
      : local
        ? local.title
        : `Stop losing ${area.trade.toLowerCase()} calls near ${area.landmark}`
  const description = locale === 'es' ? area.blurbEs : area.blurb
  const ctaTitle =
    locale === 'es' ? area.ctaTitleEs : `Ready to stop losing ${area.city} jobs to voicemail?`

  const sameCity = local
    ? SERVICE_AREAS.filter((item) => item.city === area.city && item.slug !== area.slug)
    : []
  const sameTrade = local
    ? LOCAL_AREAS.filter((item) => item.local?.tradeKey === local.tradeKey && item.slug !== area.slug)
    : []

  return (
    <SystemsPageShell locale={locale}>
      <main>
        <div className="wrap hero">
          <div className="herocard">
            <div className="herocopy">
              <div className="heropill">
                <span className="dot" />
                {eyebrow}
              </div>
              <h1 className="h1">{title}</h1>
              <p className="lead">{description}</p>
            </div>
          </div>
        </div>

        {local && (
          <section className="block">
            <div className="wrap detail">
              <div className="card">
                <p>{locale === 'es' ? local.cityLineEs : local.cityLine}</p>
                <p className="howbox">{locale === 'es' ? local.howEs : local.how}</p>
              </div>
              <div className="card">
                {sameCity.length > 0 && (
                  <>
                    <h2 className="h3">{t.otherTrades(area.city)}</h2>
                    <ul className="towns">
                      {sameCity.map((item) => (
                        <li key={item.slug}>
                          <Link href={lp(locale, `/service-areas/${item.slug}`)}>{areaLabel(locale, item)}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {sameTrade.length > 0 && (
                  <>
                    <h2 className="h3" style={{ marginTop: sameCity.length ? 24 : 0 }}>
                      {t.nearby(locale === 'es' ? area.tradeEs : area.trade)}
                    </h2>
                    <ul className="towns">
                      {sameTrade.map((item) => (
                        <li key={item.slug}>
                          <Link href={lp(locale, `/service-areas/${item.slug}`)}>{item.city}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <Link className="back" href={lp(locale, '/service-areas')}>
                  {t.backToAreas}
                </Link>
              </div>
            </div>
          </section>
        )}

        {!local && (
          <section className="block">
            <div className="wrap detail">
              <div className="card">
                <p className="howbox">
                  {locale === 'es'
                    ? 'La idea es sencilla. Pierdes una llamada, Roger le manda un texto a quien llamó, le hace unas preguntas sobre el trabajo y te pasa el prospecto. Tú regresas la llamada ya con los detalles en la mano.'
                    : "Here's the idea. You miss a call, Roger texts the caller back, asks a few questions about the job, and sends the lead to you. You call back with the details already in hand."}
                </p>
              </div>
              <div className="card">
                <h2 className="h3">{t.localTitle}</h2>
                <ul className="towns">
                  {SERVICE_AREAS.filter((item) => item.slug !== area.slug && !item.local).map((item) => (
                    <li key={item.slug}>
                      <Link href={lp(locale, `/service-areas/${item.slug}`)}>
                        {getCopy(locale).chrome.tradeIn(
                          locale === 'es' ? item.tradeEs : item.trade,
                          item.city,
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link className="back" href={lp(locale, '/service-areas')}>
                  {t.backToAreas}
                </Link>
              </div>
            </div>
          </section>
        )}

        <SystemsCta locale={locale} title={ctaTitle} subtitle={t.ctaSubtitle} />
      </main>
    </SystemsPageShell>
  )
}

export function ServiceAreasIndexView({ locale }: { locale: Locale }) {
  const t = getCopy(locale).serviceArea
  const groups = areasByCity()

  return (
    <SystemsPageShell locale={locale}>
      <main>
        <div className="wrap hero">
          <div className="herocard">
            <div className="herocopy">
              <div className="heropill">
                <span className="dot" />
                {t.indexEyebrow}
              </div>
              <h1 className="h1">{t.indexTitle}</h1>
              <p className="lead">{t.indexDescription}</p>
            </div>
          </div>
        </div>

        <section className="block">
          <div className="wrap">
            <div className="mx center">
              <span className="eyebrow">{t.whereEyebrow}</span>
              <h2 className="h2" style={{ marginTop: 16 }}>
                {t.whereTitle}
              </h2>
              <p className="lead" style={{ marginTop: 16 }}>
                {t.whereLead}
              </p>
            </div>
            <div className="tx">
              <div className="card">
                <h3 className="h3">{t.texasTitle}</h3>
                <p className="muted" style={{ margin: '10px 0 0' }}>
                  {t.texasBody}
                </p>
              </div>
              <div className="card">
                <h3 className="h3">{t.dfwTitle}</h3>
                <p className="muted" style={{ margin: '10px 0 0' }}>
                  {t.dfwBody}
                </p>
              </div>
            </div>
            <div className="card cityblock">
              <h3 className="h3">{t.citiesLabel}</h3>
              <ul className="towns" aria-label={t.citiesLabel}>
                {DFW_CITIES.map((city) => {
                  const slug = cityPageSlug(city)
                  return (
                    <li key={city}>
                      {slug ? <Link href={lp(locale, `/service-areas/${slug}`)}>{city}</Link> : city}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>

        <section className="block" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="mx center">
              <span className="eyebrow">{t.tradesEyebrow}</span>
              <h2 className="h2" style={{ marginTop: 16 }}>
                {t.tradesTitle}
              </h2>
              <p className="lead" style={{ marginTop: 16 }}>
                {t.tradesLead}
              </p>
            </div>
            <div className="tradegrid">
              {CORE_TRADES.map((trade) => (
                <article key={trade.key} className="card tradecard">
                  <h3 className="h3">{locale === 'es' ? trade.nameEs : trade.name}</h3>
                  <p>{locale === 'es' ? trade.howEs : trade.how}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="block" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="mx center">
              <span className="eyebrow">{t.localEyebrow}</span>
              <h2 className="h2" style={{ marginTop: 16 }}>
                {t.localTitle}
              </h2>
              <p className="lead" style={{ marginTop: 16 }}>
                {t.localLead}
              </p>
            </div>
            <div className="localgrid">
              {groups.map(({ city, areas }) => (
                <div key={city} className="card localcard">
                  <h3>{city}</h3>
                  <ul>
                    {areas.map((area) => (
                      <li key={area.slug}>
                        <Link href={lp(locale, `/service-areas/${area.slug}`)}>{areaLabel(locale, area)}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SystemsCta locale={locale} />
      </main>
    </SystemsPageShell>
  )
}
