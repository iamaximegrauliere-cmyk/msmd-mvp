export type Choice = { id: string, label: string }
export type StoryChunk = { text: string, choices?: Choice[] }

// Simple mock generator — apaisant & sans contenu anxiogène.
export function generateMock(theme: string, step: string, context: string[]): StoryChunk {
  const soft = (s:string)=> s.replace(/!/g,'.')
  const baseIntro: Record<string,string> = {
    foret: "Dans une forêt douce, un sentier de mousse guide tes pas au milieu des arbres endormis.",
    ocean: "Au bord d’un océan tranquille, les vagues murmurent comme une berceuse.",
    etoiles: "Sous un ciel étoilé, une brise légère fait scintiller les constellations.",
    montagne: "Au creux d’une montagne paisible, un ruisseau chante doucement.",
    savane: "Dans une savane dorée, l’air tiède berce l’herbe haute.",
    neige: "Sur une plaine de neige lumineuse, tout semble calme et rassurant."
  }
  const intros = baseIntro
  const choices1: Choice[] = [
    { id: 'explorer', label: 'Explorer doucement' },
    { id: 'ecouter', label: 'Écouter les sons' },
    { id: 'respirer', label: 'Respirer calmement' },
  ]
  const choices2: Choice[] = [
    { id: 'ami', label: 'Rencontrer un ami' },
    { id: 'lumiere', label: 'Suivre une petite lumière' },
    { id: 'reposer', label: 'Se reposer un moment' },
  ]

  if(step==='intro'){
    return { text: intros[theme] ?? intros.foret, choices: choices1 }
  }
  if(step==='r1'){
    const c1 = context[0] ?? 'explorer'
    const map: Record<string,string> = {
      explorer: "Tu avances tranquillement et découvres des détails rassurants autour de toi.",
      ecouter: "Tu fermes les yeux et les sons doux te racontent une histoire calme.",
      respirer: "Ta respiration paisible rend le monde encore plus léger.",
    }
    return { text: map[c1], choices: choices2 }
  }
  if(step==='r2'){
    const c1 = context[0] ?? 'explorer'
    const c2 = context[1] ?? 'ami'
    const finale = `Après avoir choisi de ${c1} puis de ${c2}, tu sens une sérénité qui t’enveloppe comme une couverture douce.`
    return { text: soft(finale) }
  }
  if(step==='c1' || step==='c2'){
    // Step "c1" or "c2" just returns a neutral prompt (choices handled in UI)
    return { text: "" }
  }
  if(step==='final'){
    const poetic = "Ce soir, ton rêve devient un endroit sûr, calme et lumineux."
    return { text: soft(poetic) }
  }
  return { text: "" }
}
