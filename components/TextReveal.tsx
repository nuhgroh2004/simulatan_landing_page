'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useScroll, useTransform, MotionValue } from 'motion/react';

interface TextRevealProps {
  text: string;
  className?: string;
}

function RevealChar({ 
  char, 
  progress, 
  index, 
  total 
}: { 
  char: string; 
  progress: MotionValue<number>; 
  index: number; 
  total: number;
}) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const y = useTransform(progress, [start, end], [20, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
}

export default function TextReveal({ text, className = '' }: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [chars, setChars] = useState<string[]>([]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  useEffect(() => {
    setChars(text.split(''));
  }, [text]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div className="inline-block">
        {chars.map((char, index) => (
          <RevealChar
            key={index}
            char={char}
            progress={scrollYProgress}
            index={index}
            total={chars.length}
          />
        ))}
      </div>
    </div>
  );
}
