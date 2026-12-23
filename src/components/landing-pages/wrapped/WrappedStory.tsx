import { useCallback, useEffect, useRef, useState, type FC, type PointerEvent } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay, FaVolumeHigh, FaVolumeXmark, FaXmark } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import summitPhoto from "@/assets/images/evolv_25.webp";
import { WrappedSlides, type WrappedTheme } from "@/constants";
import { useWrappedSound } from "./useWrappedSound";
import { WrappedPhoto, WrappedRibbon, WrappedSlide } from "./WrappedSlide";

const THEMES: Record<WrappedTheme, string> = {
  navy: "bg-blue-900 text-white",
  blue: "bg-primary text-white",
  deep: "bg-blue-600 text-white",
  white: "bg-white text-blue-900",
};

const HOLD_MS = 250;
const SWIPE_PX = 40;
const LAST = WrappedSlides.length - 1;
const ICON_BUTTON =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-current/15";
const ARROW =
  "absolute top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-blue-900 text-white transition-colors hover:bg-blue-600 disabled:hidden max-md:sr-only";

const isControl = (target: EventTarget) =>
  target instanceof Element && target.closest("a, button") !== null;

export const WrappedStory: FC = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const [isHidden, setIsHidden] = useState(() => document.hidden);
  const press = useRef<{ x: number; time: number } | null>(null);

  const slide = WrappedSlides[index];
  const isLast = index === LAST;
  const { isSoundOn, toggleSound } = useWrappedSound(!isHidden && (!isPaused || isLast));

  const go = useCallback((direction: 1 | -1) => {
    setIndex((current) => Math.min(LAST, Math.max(0, current + direction)));
  }, []);
  const close = useCallback(() => navigate("/"), [navigate]);

  useEffect(() => {
    new Image().src = summitPhoto;
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "Escape") close();
      else if (event.key === " " && event.target && !isControl(event.target)) {
        event.preventDefault();
        setIsPaused((paused) => !paused);
      }
    };
    const onVisibilityChange = () => setIsHidden(document.hidden);
    globalThis.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      globalThis.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [go, close]);

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || isControl(event.target)) return;
    press.current = { x: event.clientX, time: event.timeStamp };
    setIsHeld(true);
  };

  const release = () => {
    press.current = null;
    setIsHeld(false);
  };

  const onPointerUp = (event: PointerEvent) => {
    const start = press.current;
    release();
    if (!start) return;
    const moved = event.clientX - start.x;
    if (Math.abs(moved) > SWIPE_PX) go(moved < 0 ? 1 : -1);
    else if (event.timeStamp - start.time < HOLD_MS)
      go(event.clientX < globalThis.innerWidth / 3 ? -1 : 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main
        aria-label="Evolv Africa Wrapped 2026"
        className={`fixed inset-0 touch-none overflow-hidden select-none font-poppins transition-colors duration-500 ${THEMES[slide.theme]}`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        {slide.art === "photo" && <WrappedPhoto key={`photo-${slide.id}`} />}
        <WrappedRibbon key={`ribbon-${slide.id}`} slide={slide} />

        <div className="pointer-events-none relative mx-auto flex h-full w-[min(100vw,65dvh)] flex-col">
          <div className="px-4 pt-3">
            <div className="flex gap-1" aria-hidden="true">
              {WrappedSlides.map(({ id, seconds = 6 }, i) => (
                <div key={id} className="h-1 flex-1 overflow-hidden rounded-full bg-current/30">
                  {i <= index && (
                    <div
                      className="h-full origin-left rounded-full bg-current"
                      style={
                        i === index && !isLast && !reduceMotion
                          ? {
                              animation: `wrapped-fill ${seconds}s linear`,
                              animationPlayState: isPaused || isHeld || isHidden ? "paused" : "running",
                            }
                          : undefined
                      }
                      onAnimationEnd={() => go(1)}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between py-2">
              <p className="text-sm font-semibold">Evolv Africa Wrapped 2026</p>
              <div className="pointer-events-auto -mr-2 flex">
                <button
                  type="button"
                  className={ICON_BUTTON}
                  aria-label={isSoundOn ? "Turn sound off" : "Turn sound on"}
                  onClick={toggleSound}
                >
                  {isSoundOn ? (
                    <FaVolumeHigh size={18} aria-hidden="true" />
                  ) : (
                    <FaVolumeXmark size={18} aria-hidden="true" />
                  )}
                </button>
                {!isLast && !reduceMotion && (
                  <button
                    type="button"
                    className={ICON_BUTTON}
                    aria-label={isPaused ? "Play" : "Pause"}
                    onClick={() => setIsPaused((paused) => !paused)}
                  >
                    {isPaused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
                  </button>
                )}
                <button type="button" className={ICON_BUTTON} aria-label="Close" onClick={close}>
                  <FaXmark size={22} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
          <div className="[container-type:size] min-h-0 flex-1" aria-live={isPaused ? "polite" : "off"}>
            <WrappedSlide
              key={slide.id}
              slide={slide}
              onReplay={isLast ? () => setIndex(0) : undefined}
            />
          </div>
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          className={`${ARROW} left-6`}
          disabled={index === 0}
          onClick={() => go(-1)}
        >
          <FaChevronLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          className={`${ARROW} right-6`}
          disabled={isLast}
          onClick={() => go(1)}
        >
          <FaChevronRight size={22} aria-hidden="true" />
        </button>
      </main>
    </MotionConfig>
  );
};
