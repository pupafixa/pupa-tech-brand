"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";

type MotionLinkProps = Omit<ComponentProps<typeof motion.a>, "whileHover" | "whileTap" | "transition"> & {
  children: ReactNode;
};

export function MotionLink({ children, ...props }: MotionLinkProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      {...props}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
    >
      {children}
    </motion.a>
  );
}
