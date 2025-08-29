import React from 'react'

const THEMES = [
  { id: 'foret', label: 'Forêt magique', emoji: '🌲' },
  { id: 'ocean', label: 'Océan tranquille', emoji: '🌊' },
  { id: 'etoiles', label: 'Ciel étoilé', emoji: '✨' },
  { id: 'montagne', label: 'Montagne paisible', emoji: '🏔️' },
  { id: 'savane', label: 'Savane douce', emoji: '🦒' },
  { id: 'neige', label: 'Neige lumineuse', emoji: '❄️' },
]

export function ThemePicker({ onPick, onBack }:{ onPick:(t:string)=>void, onBack:()=>void }){
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-center">Choisis un thème</h2>
      <div className="grid grid-cols-2 gap-3">
        {THEMES.map(t => (
          <button key={t.id} onClick={() => onPick(t.id)}
            className="rounded-2xl p-4 bg-slate-800 hover:bg-slate-700 transition text-left shadow">
            <div className="text-3xl">{t.emoji}</div>
            <div className="mt-2 font-medium">{t.label}</div>
          </button>
        ))}
      </div>
      <div className="text-center">
        <button onClick={onBack} className="text-sm opacity-80 hover:opacity-100">Retour</button>
      </div>
    </div>
  )
}
