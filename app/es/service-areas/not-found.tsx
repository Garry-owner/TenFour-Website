'use client'

import Link from 'next/link'
import { SystemsPageShell } from '@/components/home-systems/systems-chrome'
import { getCopy } from '@/lib/copy'
import { lp } from '@/lib/locale'

export default function SpanishServiceAreasNotFound() {
  const t = getCopy('es')
  return (
    <SystemsPageShell locale="es">
      <main>
        <div className="wrap hero">
          <div className="herocard">
            <div className="herocopy">
              <div className="heropill">
                <span className="dot" />
                404
              </div>
              <h1 className="h1">{t.notFound.title}</h1>
              <p className="lead">{t.notFound.body}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
                <Link className="btn btn-or" href={lp('es', '/service-areas')}>
                  {t.serviceArea.allAreas}
                </Link>
                <Link className="btn btn-ghost" href={lp('es', '/')}>
                  {t.notFound.home}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </SystemsPageShell>
  )
}
