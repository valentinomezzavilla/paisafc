import { useState, type FormEvent } from 'react'
import { joinSection as t } from '../../data/texts'
import { Topo } from '../ui/Topo'

// URL de producción del webhook de n8n (ver .env.example).
const WEBHOOK = import.meta.env.VITE_JUGADORES_WEBHOOK as string | undefined

const field =
  'mt-1.5 w-full rounded-xl border border-gold/25 bg-night/60 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold'

type Status = 'idle' | 'sending' | 'ok' | 'error' | 'needCategory'

/** Formulario para sumarse al club: manda los datos al webhook de n8n, que los guarda en Google Sheets. */
export function JoinForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Guardar el form acá: después del await, React ya dejó e.currentTarget en null.
    const form = e.currentTarget
    const f = new FormData(form)
    const categorias = f.getAll('categorias')
    if (categorias.length === 0) return setStatus('needCategory')

    setStatus('sending')
    try {
      const res = await fetch(WEBHOOK!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(f), categorias }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="sumate" aria-labelledby="join-title" className="relative isolate overflow-hidden bg-night text-cream">
      <Topo opacity={0.07} parallax={8} className="-z-10" />
      <div className="mx-auto max-w-2xl px-4 py-24 sm:px-8 md:py-32">
        <p className="font-jersey text-xs font-bold tracking-[0.35em] text-gold uppercase sm:text-sm">{t.eyebrow}</p>
        <h2
          id="join-title"
          className="mt-2 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] font-extrabold"
          style={{ fontVariationSettings: '"SOFT" 60' }}
        >
          {t.title}
        </h2>
        <p className="mt-4 text-cream/75">{t.intro}</p>

        <form onSubmit={onSubmit} className="mt-10 grid gap-5 sm:grid-cols-2">
          <label className="sm:col-span-2">
            {t.labels.nombre}
            <input name="nombre" required maxLength={120} autoComplete="name" className={field} />
          </label>
          <label>
            {t.labels.edad}
            <input name="edad" type="number" inputMode="numeric" min={12} max={80} className={field} />
          </label>
          <label>
            {t.labels.whatsapp}
            <input name="whatsapp" type="tel" required maxLength={30} autoComplete="tel" className={field} />
          </label>
          <label className="sm:col-span-2">
            {t.labels.email}
            <input name="email" type="email" maxLength={120} autoComplete="email" className={field} />
          </label>

          <fieldset className="sm:col-span-2">
            <legend>{t.labels.categorias}</legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {t.categories.map((c) => (
                <label
                  key={c}
                  className="flex cursor-pointer items-center gap-2 rounded-full border border-gold/25 px-4 py-2 has-[:checked]:border-gold has-[:checked]:bg-gold has-[:checked]:text-forest-deep has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-crest-gold"
                >
                  <input type="checkbox" name="categorias" value={c} className="sr-only" />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>

          <label>
            {t.labels.posicion}
            <select name="posicion" className={field} defaultValue="">
              <option value="" disabled>
                —
              </option>
              {t.positions.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label>
            {t.labels.entrenaSemana}
            <select name="entrenaSemana" required className={field} defaultValue="">
              <option value="" disabled>
                —
              </option>
              {t.yesNo.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2">
            {t.labels.experiencia}
            <textarea name="experiencia" rows={3} maxLength={500} className={field} />
          </label>

          {/* Honeypot: las personas no lo ven; los bots lo llenan y el workflow los descarta. */}
          <input name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === 'sending' || !WEBHOOK}
              className="rounded-full bg-gold px-8 py-3 font-semibold text-forest-deep transition-colors hover:bg-crest-gold disabled:opacity-60"
            >
              {status === 'sending' ? t.sending : t.submit}
            </button>
            <p role="status" className="mt-4 min-h-6 text-sm text-cream/80">
              {status === 'ok' && t.ok}
              {status === 'error' && t.error}
              {status === 'needCategory' && t.needCategory}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
