"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Music } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Ensure JSX intrinsic elements exist in environments without React's types
declare global {
  namespace JSX {
    interface IntrinsicElements {
      audio: any
      div: any
      span: any
      svg: any
      button: any
    }
  }
}

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState([50])
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume[0] / 100
    }
  }, [volume])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 rounded-full border border-white/10 bg-black/60 p-2 pr-6 backdrop-blur-md transition-all hover:bg-black/80">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
        <Music className={cn("h-5 w-5 text-primary transition-all", isPlaying && "animate-pulse")} />
      </div>

      <div className="flex flex-col">
        <span className="text-xs font-medium text-white/90">Promises</span>
        <span className="text-[10px] text-white/50">Megadeth</span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full text-white hover:bg-white/10 hover:text-white"
          onClick={togglePlay}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
        </Button>

        <div className="hidden w-20 sm:flex">{/* Hidden on mobile to save space */}</div>
      </div>

      {/* Hidden audio element - In a real app, you would put the actual URL here */}
      {/* Since we can't host the copyrighted file, we use a placeholder or user would replace this */}
      <audio
        ref={audioRef}
        src="/promises.mp3"
        loop
      />
    </div>
  )
}
