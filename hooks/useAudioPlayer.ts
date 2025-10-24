import { useRef, useState } from "react";

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);

  const play = (url: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    // 👇 if YouTube link, use your backend converter
    const isYouTube = url.includes("youtube.com") || url.includes("youtu.be");
    const streamUrl = isYouTube ? `/api/convert?url=${encodeURIComponent(url)}` : url;

    const audio = new Audio(streamUrl);
    audioRef.current = audio;

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setCurrentTrack(url);
      })
      .catch((err) => console.error("Error playing audio:", err));

    audio.onended = () => setIsPlaying(false);
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return { isPlaying, currentTrack, play, pause };
}