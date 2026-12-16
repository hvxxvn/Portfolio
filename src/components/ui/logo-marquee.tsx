import { memo, useState, useEffect, type ReactNode } from "react"
import { useMotionValue, animate, motion } from "motion/react"
import useMeasure from "react-use-measure"

export type Logo = { src: string; alt: string }

type SliderProps = { children: ReactNode; gap?: number; duration?: number; durationOnHover?: number; reverse?: boolean }

const InfiniteSlider = memo(function InfiniteSlider({ children, gap = 16, duration = 25, durationOnHover, reverse = false }: SliderProps) {
  const [currentDuration, setCurrentDuration] = useState(duration)
  const [ref, { width }] = useMeasure()
  const translation = useMotionValue(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [key, setKey] = useState(0)

  useEffect(() => {
    const contentSize = width + gap
    const from = reverse ? -contentSize / 2 : 0
    const to = reverse ? 0 : -contentSize / 2
    const controls = isTransitioning
      ? animate(translation, [translation.get(), to], {
          ease: "linear",
          duration: currentDuration * Math.abs((translation.get() - to) / contentSize),
          onComplete: () => {
            setIsTransitioning(false)
            setKey((k) => k + 1)
          },
        })
      : animate(translation, [from, to], {
          ease: "linear",
          duration: currentDuration,
          repeat: Infinity,
          repeatType: "loop",
          onRepeat: () => translation.set(from),
        })
    return () => controls.stop()
  }, [key, translation, currentDuration, width, gap, isTransitioning, reverse])

  const hover = (d: number) => () => {
    setIsTransitioning(true)
    setCurrentDuration(d)
  }

  return (
    <div className="overflow-hidden">
      <motion.div
        ref={ref}
        className="flex w-max items-center"
        style={{ x: translation, gap }}
        onHoverStart={durationOnHover ? hover(durationOnHover) : undefined}
        onHoverEnd={durationOnHover ? hover(duration) : undefined}
      >
        {children}
        {children}
      </motion.div>
    </div>
  )
})

const BASE = "https://cdn.21st.dev/assets/mirror/"
const LOGOS: Logo[] = [
  ["Nvidia", "bd/bdf5f3ae72bcfda892a686c03b7932985c694e9a9828643c980601bbc9e53cb4"],
  ["Supabase", "31/319eeae853dd1af99d442b6c16b6c38dc52a66a719f8e502c65f85d26255cbd3"],
  ["OpenAI", "2b/2bcdd4124223e3bf8e66bc08ce0ac32a6cc42ffe3584bbecfd377847176a188d"],
  ["Vercel", "56/5624b7c243ac8d60e848fb5ea222ec932c1600df54a2762238b37498372fb0c8"],
  ["GitHub", "90/90f01a9537335666282ae5acc80bd4305f86d085a92d60904c3aa3ccc4414570"],
  ["Clerk", "96/96517bce3574d648280ff639d01d9889f354b488b3f826db5df746d730232a0c"],
  ["Turso", "fc/fc7b090ebcfc468d24a1dc482b2db1fcbfd99ca14568552a30ce553d6dda7fcb"],
  ["Claude", "e8/e8514b1206f79e1abdafcc1d2632393cc7cfbcbbe25426ac5143b17b184b56b8"],
].map(([alt, path]) => ({ alt, src: BASE + path + ".svg" }))

export default function LogoMarquee({ logos = LOGOS }: { logos?: Logo[] }) {
  return (
    <div className="max-w-7xl mx-auto overflow-hidden py-4 mask-[linear-gradient(to_right,transparent,black_25%,black_75%,transparent)]">
      <InfiniteSlider gap={42} reverse duration={80} durationOnHover={25}>
        {[...logos, ...logos].map((logo, i) => (
          <img key={logo.alt + i} src={logo.src} alt={logo.alt} className="pointer-events-none h-4 select-none md:h-5 brightness-0" />
        ))}
      </InfiniteSlider>
    </div>
  )
}
