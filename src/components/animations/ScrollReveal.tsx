'use client';

import { motion } from 'framer-motion';
import { ReactNode, useRef } from 'react';
import { useInView } from 'framer-motion';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  stagger?: number; // 子要素間の遅延時間（秒）
}

/**
 * スクロール位置で順次表示されるアニメーションコンポーネント
 * 子要素が複数ある場合、staggerプロパティで順次表示される
 * 
 * @example
 * <ScrollReveal stagger={0.1}>
 *   <Box>要素1</Box>
 *   <Box>要素2</Box>
 *   <Box>要素3</Box>
 * </ScrollReveal>
 */
export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.6,
  className,
  stagger = 0,
}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // 子要素が複数ある場合の処理
  const childrenArray = Array.isArray(children) ? children : [children];

  return (
    <div ref={ref} className={className}>
      {childrenArray.map((child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{
            duration,
            delay: delay + index * stagger,
            ease: [0.4, 0, 0.2, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

