'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SlideInProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
}

/**
 * スライドインアニメーションコンポーネント
 * 指定した方向からスライドして表示される
 * 
 * @example
 * <SlideIn direction="left" delay={0.3} distance={100}>
 *   <Card>コンテンツ</Card>
 * </SlideIn>
 */
export default function SlideIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.8,
  distance = 50,
  className,
}: SlideInProps) {
  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  const initial = {
    opacity: 0,
    ...directionMap[direction],
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

