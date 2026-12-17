import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/fraunces/soft'
import '@fontsource-variable/big-shoulders-display/wght'
import '@fontsource-variable/instrument-sans/wght'
import './index.css'
import { JoinForm } from './components/jugadores/JoinForm'
import { CrestImage } from './components/ui/CrestImage'
import { site } from './data/texts'

// Página aparte para quien quiere jugar: solo el escudo y el formulario, sin la landing.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="grain">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2.5 px-4 sm:px-8">
          <CrestImage alt="" sizes="40px" className="h-10 w-auto" fetchPriority="high" />
          <span className="font-jersey text-xl font-extrabold tracking-wide uppercase">{site.name}</span>
        </div>
      </header>
      <main>
        <JoinForm />
      </main>
    </div>
  </StrictMode>,
)
