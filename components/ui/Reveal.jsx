'use client';

import { motion, useReducedMotion } from 'framer-motion';
import styles from './Reveal.module.css';

const EASE = [0.2, 0.7, 0.3, 1];

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  once = true,
  amount = 0.12,
  ...rest
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`${styles.reveal} ${className}`.trim()}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
