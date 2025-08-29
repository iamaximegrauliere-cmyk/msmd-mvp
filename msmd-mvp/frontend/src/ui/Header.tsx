import React from 'react'

export function Header({ onHome }: { onHome: () => void }){
  return (
    <header className="bg-slate-800/60 backdrop-blur sticky top-0 z-10">
      <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
        <button onClick={onHome} className="text-sm opacity-80 hover:opacity-100">Accueil</button>
        <div className="text-sm opacity-70">Mode privé • Sans compte</div>
      </div>
    </header>
  )
}
