import { useCallback, useEffect, useRef, useState } from "react";
import music from "@/assets/wrapped/wrapped-music.m4a";

// The track repeats every 25.6 seconds, so these two points sound the same
const LOOP_START = 8;
const LOOP_END = 33.6;
const VOLUME = 0.4;
const FADE_IN = 0.8;
const FADE_OUT = 0.15;
const FADE_OUT_MS = 800;

export function useWrappedSound(isPlaying: boolean) {
  const audio = useRef<{ context: AudioContext; volume: GainNode } | null>(null);
  const [isWanted, setIsWanted] = useState(true);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const shouldSound = isPlaying && isWanted;

  useEffect(() => {
    if (!("AudioContext" in globalThis)) return;
    const context = new AudioContext();
    const volume = new GainNode(context, { gain: 0 });
    volume.connect(context.destination);
    audio.current = { context, volume };
    let isMounted = true;

    context.onstatechange = () => {
      if (isMounted && context.state === "running") setIsUnlocked(true);
    };
    fetch(music)
      .then((response) => response.arrayBuffer())
      .then((data) => context.decodeAudioData(data))
      .then((buffer) => {
        if (!isMounted) return;
        const source = new AudioBufferSourceNode(context, {
          buffer, loop: true, loopStart: LOOP_START, loopEnd: LOOP_END,
        });
        source.connect(volume);
        source.start();
      })
      .catch(() => {});

    return () => {
      isMounted = false;
      audio.current = null;
      volume.gain.setTargetAtTime(0, context.currentTime, FADE_OUT);
      setTimeout(() => void context.close(), FADE_OUT_MS);
    };
  }, []);

  useEffect(() => {
    if (!audio.current) return;
    const { context, volume } = audio.current;

    if (!shouldSound) {
      volume.gain.setTargetAtTime(0, context.currentTime, FADE_OUT);
      const timer = setTimeout(() => void context.suspend(), FADE_OUT_MS);
      return () => clearTimeout(timer);
    }

    // Browsers keep audio locked until the visitor taps or presses a key
    const start = () => void context.resume().catch(() => {});
    volume.gain.setTargetAtTime(VOLUME, context.currentTime, FADE_IN);
    start();
    globalThis.addEventListener("click", start);
    globalThis.addEventListener("keydown", start);
    return () => {
      globalThis.removeEventListener("click", start);
      globalThis.removeEventListener("keydown", start);
    };
  }, [shouldSound]);

  const isSoundOn = isWanted && isUnlocked;
  const toggleSound = useCallback(() => {
    setIsWanted(!isSoundOn);
  }, [isSoundOn]);

  return { isSoundOn, toggleSound };
}
