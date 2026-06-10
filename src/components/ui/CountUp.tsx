"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, motion } from "framer-motion";

type CountUpProps = {
  value: string;
  suffix?: string;
  duration?: number;
};

export default function CountUp({
  value,
  suffix = "",
  duration = 1.4,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState("0");

  const isNumeric = /^\d+/.test(value);

  useEffect(() => {
    if (!isInView) return;

    if (!isNumeric || shouldReduceMotion) {
      setDisplay(value);
      return;
    }

    const numericMatch = value.match(/^(\d+)/)!;
    const target = parseInt(numericMatch[1], 10);
    const prefix = value.slice(numericMatch[1].length);
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${Math.round(target * eased)}${prefix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration, shouldReduceMotion, isNumeric]);

  if (!isNumeric) {
    return (
      <motion.span
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        {value}
      </motion.span>
    );
  }

  return (
    <span ref={ref}>
      {display}
      {suffix && (
        <span style={{ color: "inherit", opacity: 0.7 }}>{suffix}</span>
      )}
    </span>
  );
}
