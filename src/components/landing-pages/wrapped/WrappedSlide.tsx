import type { FC, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import summitPhoto from "@/assets/images/evolv_25.webp";
import whatsappQr from "@/assets/wrapped/whatsapp-qr.png";
import {
  COMMUNITY_URL,
  WrappedNumbers,
  type WrappedLine,
  type WrappedSlideData,
} from "@/constants";
import { CountUp } from "./CountUp";

const HEADING = "font-neue-machina font-extrabold uppercase";
const EASE = [0.16, 1, 0.3, 1] as const;

// Sizes are design pixels on a 1080x1350 slide, scaled to whichever side of the screen is tighter.
const u = (px: number) => `calc(min(100cqw / 1080, 100cqh / 1350) * ${px})`;

const Rise: FC<{ delay: number; children: ReactNode }> = ({ delay, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

const Lines: FC<{ lines: WrappedLine[]; delay: number }> = ({ lines, delay }) =>
  lines.map(({ text, strong, size = 42 }, i) => (
    <Rise key={text} delay={delay + i * 0.15}>
      <p
        className={`text-balance leading-snug ${strong ? "font-bold" : "font-medium"}`}
        style={{ fontSize: u(size) }}
      >
        {text}
      </p>
    </Rise>
  ));

export const WrappedRibbon: FC<{ slide: WrappedSlideData }> = ({ slide }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex justify-center"
      initial={reduceMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
      animate={{ clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration: 1.4, ease: "easeInOut" }}
    >
      <div className="[container-type:size] relative h-full w-[min(100vw,65dvh)]">
        {slide.art === "circles" && (
          <svg
            viewBox="0 0 1080 1350"
            className="absolute inset-0 h-full w-full overflow-visible fill-none stroke-blue-200"
            strokeWidth={34}
          >
            {[70, 150, 230, 310].map((r) => (
              <circle key={r} cx={790} cy={760} r={r} />
            ))}
          </svg>
        )}
        <svg
          viewBox="0 0 1080 1350"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible fill-none stroke-green-400"
          style={{ strokeWidth: u(54) }}
        >
          <path d={slide.ribbon} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          {slide.art === "arrow" && (
            <path d="M700 440 L 900 440 L 900 640" vectorEffect="non-scaling-stroke" />
          )}
        </svg>
      </div>
    </motion.div>
  );
};

const Numbers: FC = () => (
  <dl style={{ marginBottom: "9cqh" }}>
    {WrappedNumbers.map(({ platform, count, label }, i) => (
      <Rise key={platform} delay={0.5 + i * 0.25}>
        <div
          className="flex items-baseline justify-between border-t-2 border-blue-900"
          style={{ paddingBlock: u(16) }}
        >
          <dt className="font-semibold" style={{ fontSize: u(38) }}>
            {platform}
          </dt>
          <dd className="flex items-baseline font-medium" style={{ gap: u(18), fontSize: u(30) }}>
            <span className={`${HEADING} leading-none text-primary`} style={{ fontSize: u(84) }}>
              <CountUp value={count} delay={0.5 + i * 0.25} />
            </span>
            <span style={{ width: u(220) }}>{label}</span>
          </dd>
        </div>
      </Rise>
    ))}
  </dl>
);

const CommunityLink: FC = () => (
  <a
    href={COMMUNITY_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="pointer-events-auto block shrink-0 bg-white text-center font-bold text-blue-900"
    style={{ width: u(330), padding: u(20), fontSize: u(34) }}
  >
    <img src={whatsappQr} alt="" className="block w-full" />
    <span className="block" style={{ marginTop: u(10) }}>
      Scan or tap
    </span>
    <span className="sr-only"> to join our WhatsApp community</span>
  </a>
);

const Ending: FC<{ onReplay: () => void }> = ({ onReplay }) => (
  <Rise delay={1.6}>
    <div className="pointer-events-auto flex flex-wrap gap-3 pt-3">
      <Link
        to="/"
        className="inline-flex h-12 items-center rounded-lg bg-green-400 px-6 font-semibold text-blue-900 transition-colors hover:bg-green-300"
      >
        Explore Evolv Africa
      </Link>
      <button
        type="button"
        onClick={onReplay}
        className="h-12 cursor-pointer rounded-lg border-2 border-white px-6 font-semibold transition-colors hover:bg-white hover:text-primary"
      >
        Watch again
      </button>
    </div>
  </Rise>
);

export const WrappedPhoto: FC = () => (
  <motion.div
    className="absolute inset-x-0 top-0 h-[54%] overflow-hidden"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  >
    <motion.img
      src={summitPhoto}
      alt="Audience at the 2025 LinkedIn Local Nigeria Summit"
      className="h-full w-full object-cover object-[30%_50%]"
      initial={{ scale: 1.12 }}
      animate={{ scale: 1 }}
      transition={{ duration: 6, ease: "easeOut" }}
    />
    <div className="absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-blue-900 to-transparent" />
  </motion.div>
);

export const WrappedSlide: FC<{ slide: WrappedSlideData; onReplay?: () => void }> = ({
  slide,
  onReplay,
}) => {
  const heading = (
    <h1 className={`${HEADING} leading-none`} style={{ fontSize: u(slide.headlineSize) }}>
      {slide.headline.map((line, i) => (
        <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span
            className="block"
            initial={{ y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: EASE }}
          >
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </h1>
  );

  return (
    <div
      className="pointer-events-none flex h-full flex-col justify-between font-poppins"
      style={{ paddingInline: u(80), paddingTop: u(36), paddingBottom: u(90) }}
    >
      <div className="flex flex-col" style={{ gap: u(40) }}>
        {slide.date && (
          <Rise delay={0}>
            <p className="font-semibold leading-tight" style={{ fontSize: u(38) }}>
              {slide.date}
            </p>
          </Rise>
        )}
        {!slide.headlineAtBottom && heading}
        {slide.topLines && <Lines lines={slide.topLines} delay={0.6} />}
      </div>

      {slide.art === "numbers" ? (
        <Numbers />
      ) : (
        <div className="flex items-end justify-between" style={{ gap: u(40) }}>
          <div className="flex flex-col" style={{ gap: u(24) }}>
            {slide.headlineAtBottom && heading}
            {slide.stat && (
              <p
                className={`${HEADING} leading-[0.86] tracking-[-0.04em] text-green-400`}
                style={{ fontSize: u(300) }}
              >
                <CountUp value={slide.stat} delay={0.5} />
              </p>
            )}
            <Lines lines={slide.lines} delay={0.7} />
            {onReplay && <Ending onReplay={onReplay} />}
          </div>
          {slide.art === "qr" && (
            <Rise delay={1}>
              <CommunityLink />
            </Rise>
          )}
        </div>
      )}
    </div>
  );
};
