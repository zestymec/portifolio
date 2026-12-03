"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SPRING_ORGANIC } from "@/lib/motion";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={SPRING_ORGANIC}
    >
      {children}
    </motion.div>
  );
}
