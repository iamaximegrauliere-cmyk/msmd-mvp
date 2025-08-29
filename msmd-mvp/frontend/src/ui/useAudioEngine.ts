import { useEffect, useRef, useState } from 'react'

// Simple audio engine: Web Speech API + WebAudio ambient
export function useAudioEngine(){
  const [ttsOn, setTtsOn] = useState(true)
  const [musicOn, setMusicOn] = useState(true)

  const audioCtxRef = useRef<AudioContext | null>(null)
  const ambientNodeRef = useRef<AudioScheduledSourceNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  useEffect(()=>{
    if(musicOn){
      startAmbient()
    } else {
      stopAmbient()
    }
    return () => { stopAmbient() }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [musicOn])

  const startAmbient = () => {
    if(typeof window === 'undefined') return
    const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext
    if(!audioCtxRef.current){
      audioCtxRef.current = new AudioCtx()
    }
    const ctx = audioCtxRef.current!
    stopAmbient()

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    gain.gain.value = 0.02 // very soft
    osc.type = 'sine'
    osc.frequency.value = 174 // Solfeggio-like soft tone
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    ambientNodeRef.current = osc
    gainRef.current = gain
  }

  const stopAmbient = () => {
    if(ambientNodeRef.current){
      try{ ambientNodeRef.current.stop() }catch{}
      ambientNodeRef.current.disconnect()
      ambientNodeRef.current = null
    }
    if(gainRef.current){
      try{ gainRef.current.disconnect() }catch{}
      gainRef.current = null
    }
  }

  const speak = (text:string) => {
    if(!ttsOn) return
    if('speechSynthesis' in window){
      const utter = new SpeechSynthesisUtterance(text)
      const voices = window.speechSynthesis.getVoices()
      const softVoice = voices.find(v => /fr|FR/.test(v.lang)) || voices[0]
      if(softVoice) utter.voice = softVoice
      utter.rate = 0.95
      utter.pitch = 1.0
      utter.volume = 1.0
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utter)
    }
  }

  const stopAll = () => {
    if('speechSynthesis' in window){
      window.speechSynthesis.cancel()
    }
    stopAmbient()
  }

  return { ttsOn, setTtsOn, musicOn, setMusicOn, speak, stopAll }
}
