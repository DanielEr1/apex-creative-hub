"use client"

import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  duration?: number
  amount?: number
}

export function Reveal({ children, className, delay = 0, y = 28, duration = 0.8, amount = 0.2 }: RevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

type MaskLineProps = {
  children: ReactNode
  className?: string
  innerClassName?: string
  delay?: number
}

export function MaskLine({ children, className, innerClassName, delay = 0 }: MaskLineProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <span className={cn("block", className)}>{children}</span>
  }

  return (
    <motion.span
      className={cn("block overflow-hidden", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.span
        className={cn("block will-change-transform", innerClassName)}
        variants={{
          hidden: { y: "112%" },
          show: { y: "0%", transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}
