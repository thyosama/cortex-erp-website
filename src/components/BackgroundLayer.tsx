'use client';

import { useEffect, useRef, useState } from 'react';

export default function BackgroundLayer() {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const idleTimer = useRef<number | null>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setActive(true);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setActive(false), 300);
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      <div
        className="absolute pointer-events-none"
        style={{
          left: pos.x - 140,
          top: pos.y - 140,
          width: 280,
          height: 280,
          opacity: active ? 1 : 0,
          background:
            'radial-gradient(circle at center, rgba(18,168,255,0.08), rgba(18,168,255,0.03) 45%, transparent 50%)',
          transition: 'left 60ms linear, top 60ms linear, opacity 700ms ease'
        }}
      />
    </div>
  );
}
