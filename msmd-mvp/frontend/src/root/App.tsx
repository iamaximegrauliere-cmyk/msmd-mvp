import React, { useMemo, useState } from 'react'
import { ThemePicker } from '../ui/ThemePicker'
import { StoryEngine } from '../ui/StoryEngine'
import { Header } from '../ui/Header'

export type Step = 'home'|'theme'|'intro'|'c1'|'r1'|'c2'|'r2'|'final'|'narration'

export default function App() {
  const [step, setStep] = useState<Step>('home')
  const [theme, setTheme] = useState<string | null>(null)

  const go = (s: Step) => () => setStep(s)
  const onPickTheme = (t: string) => { setTheme(t); setStep('intro') }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onHome={go('home')} />
      <main className="flex-1 max-w-xl mx-auto px-4 py-6">
        {step === 'home' && (
          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold">My Story – My Dream</h1>
            <p className="opacity-80">Des histoires apaisantes et interactives pour le rituel du coucher.</p>
            <button onClick={() => setStep('theme')} className="px-6 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-600 transition">
              Démarrer
            </button>
          </div>
        )}
        {step === 'theme' && <ThemePicker onPick={onPickTheme} onBack={go('home')} />}
        {step !== 'home' && step !== 'theme' && (
          <StoryEngine step={step} setStep={setStep} theme={theme}/>
        )}
      </main>
      <footer className="text-center text-xs opacity-60 py-4">MVP — aucune donnée personnelle collectée.</footer>
    </div>
  )
}
