'use client';

import { useEffect, useRef, useState } from 'react';

interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  animateOn?: 'hover' | 'view' | 'both';
  className?: string;
  encryptedClassName?: string;
  sequential?: boolean;
  revealDirection?: 'start' | 'end' | 'center';
  characters?: string;
  useOriginalCharsOnly?: boolean;
}

export default function DecryptedText({
  text,
  speed = 50,
  maxIterations = 10,
  animateOn = 'view',
  className = '',
  encryptedClassName = '',
  sequential = false,
  revealDirection = 'start',
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?',
  useOriginalCharsOnly = false,
}: DecryptedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  const shouldAnimate = (trigger: 'hover' | 'view') => {
    return animateOn === 'both' || animateOn === trigger;
  };

  const getRandomChar = (originalChar: string) => {
    if (useOriginalCharsOnly) {
      const chars = text.split('');
      return chars[Math.floor(Math.random() * chars.length)];
    }
    if (originalChar === ' ') return ' ';
    return characters[Math.floor(Math.random() * characters.length)];
  };

  const decrypt = () => {
    if (isDecrypting) return;
    setIsDecrypting(true);

    let iterations = 0;
    const chars = text.split('');
    const revealed = new Array(chars.length).fill(false);
    
    // Determine reveal order
    let indices: number[];
    if (sequential) {
      if (revealDirection === 'end') {
        indices = chars.map((_, i) => chars.length - 1 - i);
      } else if (revealDirection === 'center') {
        const mid = Math.floor(chars.length / 2);
        indices = [];
        for (let i = 0; i < chars.length; i++) {
          if (i % 2 === 0) {
            indices.push(mid + Math.floor(i / 2));
          } else {
            indices.push(mid - Math.ceil(i / 2));
          }
        }
        indices = indices.filter(i => i >= 0 && i < chars.length);
      } else {
        indices = chars.map((_, i) => i);
      }
    } else {
      indices = chars.map((_, i) => i);
    }

    if (animationRef.current) {
      clearInterval(animationRef.current);
    }

    animationRef.current = setInterval(() => {
      let newText = chars
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (revealed[index]) return char;
          
          if (sequential) {
            const revealIndex = indices.indexOf(index);
            if (revealIndex < iterations / maxIterations * chars.length) {
              revealed[index] = true;
              return char;
            }
          } else {
            if (iterations > maxIterations) {
              revealed[index] = true;
              return char;
            }
          }
          
          return getRandomChar(char);
        })
        .join('');

      setDisplayText(newText);
      iterations++;

      if (iterations > maxIterations * 2 || revealed.every(Boolean)) {
        if (animationRef.current) {
          clearInterval(animationRef.current);
        }
        setDisplayText(text);
        setIsDecrypting(false);
        setHasAnimated(true);
      }
    }, speed);
  };

  useEffect(() => {
    if (!shouldAnimate('view') || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          decrypt();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, [hasAnimated]);

  const handleMouseEnter = () => {
    if (shouldAnimate('hover')) {
      decrypt();
    }
  };

  const handleMouseLeave = () => {
    if (shouldAnimate('hover') && animationRef.current) {
      clearInterval(animationRef.current);
      setDisplayText(text);
      setIsDecrypting(false);
    }
  };

  return (
    <span
      ref={elementRef}
      className={isDecrypting ? encryptedClassName : className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {displayText}
    </span>
  );
}
