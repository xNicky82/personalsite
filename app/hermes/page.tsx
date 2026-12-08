import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hermes',
  description: 'Vercel is set up for the agent that ships this site.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/hermes' },
}

const ROWS = [
  ['CLI', '68.7.0, signed in as xnicky82'],
  ['Team', "xnicky82's projects, hobby"],
  ['Guidance', 'Standalone skills, installed globally. The Vercel plugin does not support Hermes.'],
  ['MCP', 'https://mcp.vercel.com, authorized. list_teams returned this team.'],
  ['Project', 'nim, from xNicky82/personalsite, production branch main'],
] as const

export default function HermesPage() {
  return (
    <main className="space-y-10">
      <section className="space-y-4 text-zinc-600 dark:text-zinc-400">
        <h1 className="text-lg font-medium text-black dark:text-white">
          Hermes
        </h1>
        <p>
          This page is the proof. Vercel is set up for the agent that ships
          this site.
        </p>
      </section>
      <dl className="space-y-5 text-sm">
        {ROWS.map(([term, detail]) => (
          <div key={term} className="grid grid-cols-[5.5rem_1fr] gap-4">
            <dt className="text-zinc-500">{term}</dt>
            <dd className="text-zinc-900 dark:text-zinc-100">{detail}</dd>
          </div>
        ))}
      </dl>
    </main>
  )
}
