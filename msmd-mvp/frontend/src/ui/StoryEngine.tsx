import React, { useEffect, useMemo, useRef, useState } from 'react'
import type { Step } from '../root/App'
import { generateMock, Choice } from './story-utils'
import { useAudioEngine } from './useAudioEngine'

export function StoryEngine({ step, setStep, theme }: {
  step: Step, setStep: (s:Step)=>void, theme: string | null
}){
  const [context, setContext] = useState<string[]>([])
  const [text, setText] = useState<string>('')
  const [choices, setChoices] = useState<Choice[]|undefined>(undefined)
  const [loading, setLoading] = useState(false)

  const apiBase = import.meta.env.VITE_API_BASE as string | undefined

  const ask = async (s: Step) => {
    if(!theme) return
    setLoading(true)
    try {
      if(apiBase){
        const res = await fetch(apiBase + '/generate', {
          method:'POST',
          headers:{ 'Content-Type':'application/json' },
          body: JSON.stringify({ theme, step: s, context })
        })
        if(res.ok){
          const data = await res.json()
          setText(data.text || '')
          setChoices(data.choices || undefined)
        }else{
          // fallback mock
          const mock = generateMock(theme, s, context)
          setText(mock.text)
          setChoices(mock.choices)
        }
      } else {
        const mock = generateMock(theme, s, context)
        setText(mock.text)
        setChoices(mock.choices)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=>{
    if(!theme) return
    if(step==='intro' || step==='r1' || step==='r2' || step==='final'){
      ask(step)
    } else if(step==='narration'){
      // nothing; narration handled below
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, theme])

  const onPick = (id:string) => {
    const next = [...context, id]
    setContext(next)
    if(step==='intro'){ setStep('c1'); setTimeout(()=>setStep('r1'), 80) }
    else if(step==='r1'){ setStep('c2'); setTimeout(()=>setStep('r2'), 80) }
  }

  // Audio
  const { ttsOn, setTtsOn, musicOn, setMusicOn, speak, stopAll } = useAudioEngine()

  useEffect(()=>{
    if(step==='final'){
      // pre-speak final?
      stopAll()
    }
    if(step==='narration'){
      stopAll()
      const full = buildFullStory(theme!, context, [text])
      if(ttsOn){
        speak(full)
      }
    }
  }, [step])

  const buildFullStory = (theme:string, ctx:string[], last:string[]) => {
    const parts = []
    const p1 = generateMock(theme, 'intro', [])
    const p2 = generateMock(theme, 'r1', [ctx[0]||''])
    const p3 = generateMock(theme, 'r2', [ctx[0]||'', ctx[1]||''])
    const p4 = generateMock(theme, 'final', [])
    parts.push(p1.text, p2.text, p3.text, p4.text)
    return parts.join(' ')
  }

  return (
    <div className="space-y-6">
      {loading && <div className="text-sm opacity-70">Génération en cours…</div>}

      {(step==='intro' || step==='r1' || step==='r2' || step==='final') && (
        <div className="p-4 rounded-2xl bg-slate-800 shadow">
          <p className="leading-relaxed">{text}</p>
        </div>
      )}

      {(step==='intro' || step==='r1') && choices && (
        <div className="grid grid-cols-1 gap-3">
          {choices.map(c => (
            <button key={c.id} onClick={()=>onPick(c.id)}
              className="px-4 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-600 transition">
              {c.label}
            </button>
          ))}
        </div>
      )}

      {step==='r2' && (
        <div className="flex gap-3">
          <button onClick={()=>setStep('final')} className="px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 transition">Voir la fin</button>
          <button onClick={()=>setStep('theme')} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">Changer de thème</button>
        </div>
      )}

      {step==='final' && (
        <div className="flex flex-col gap-3">
          <button onClick={()=>setStep('narration')} className="px-4 py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-600 transition">Lancer la narration</button>
          <button onClick={()=>{ setTtsOn(!ttsOn) }} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">
            TTS {ttsOn ? 'ON' : 'OFF'}
          </button>
          <button onClick={()=>{ setMusicOn(!musicOn) }} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">
            Musique {musicOn ? 'ON' : 'OFF'}
          </button>
          <button onClick={()=>{ setTtsOn(false); setMusicOn(false); setStep('theme') }} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">
            Rejouer
          </button>
        </div>
      )}

      {step==='narration' && (
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-slate-800 shadow">
            <p className="leading-relaxed">Narration en cours… Tu peux couper la voix ou la musique à tout moment.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={()=>setTtsOn(!ttsOn)} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">Voix {ttsOn?'ON':'OFF'}</button>
            <button onClick={()=>setMusicOn(!musicOn)} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">Musique {musicOn?'ON':'OFF'}</button>
            <button onClick={()=>{ setTtsOn(false); setMusicOn(false); }} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">Silence</button>
            <button onClick={()=>{ setTtsOn(false); setMusicOn(false); setStep('theme') }} className="px-4 py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 transition">Rejouer</button>
          </div>
        </div>
      )}
    </div>
  )
}
