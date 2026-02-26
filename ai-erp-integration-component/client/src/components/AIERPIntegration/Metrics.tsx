import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Metrics Component
 * 
 * Design: 4 key metrics with animated counters
 * - Visual indicators (bars, circles)
 * - Comparison before/after
 * - Animated number counters
 */

interface Metric {
  label: string;
  before: number;
  after: number;
  unit: string;
  color: string;
  icon: string;
}

const metrics: Metric[] = [
  {
    label: 'Process Efficiency',
    before: 60,
    after: 95,
    unit: '%',
    color: 'from-green-500 to-emerald-500',
    icon: '⚡',
  },
  {
    label: 'Cost Reduction',
    before: 100,
    after: 65,
    unit: '%',
    color: 'from-yellow-500 to-orange-500',
    icon: '💰',
  },
  {
    label: 'Error Rate',
    before: 8.5,
    after: 0.8,
    unit: '%',
    color: 'from-red-500 to-rose-500',
    icon: '✓',
  },
  {
    label: 'Decision Speed',
    before: 48,
    after: 2,
    unit: 'hrs',
    color: 'from-blue-500 to-cyan-500',
    icon: '⚙️',
  },
];

interface AnimatedCounterProps {
  from: number;
  to: number;
  unit: string;
}

function AnimatedCounter({ from, to, unit }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / 2000, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = from + (to - from) * easeOut;
      setDisplayValue(Math.round(current * 10) / 10);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [from, to]);

  return (
    <span>
      {displayValue}
      {unit}
    </span>
  );
}

export default function Metrics() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {metrics.map((metric, idx) => {
        const improvement = ((metric.before - metric.after) / metric.before * 100).toFixed(0);
        const isReduction = metric.before > metric.after;

        return (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className={`relative p-8 rounded-xl border border-slate-700/50 bg-gradient-to-br ${metric.color}/5 backdrop-blur-sm overflow-hidden group`}
          >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Content */}
            <div className="relative z-10">
              {/* Icon and label */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-semibold text-slate-300">
                  {metric.label}
                </h3>
                <span className="text-2xl">{metric.icon}</span>
              </div>

              {/* Before/After comparison */}
              <div className="space-y-4 mb-6">
                {/* Before */}
                <div>
                  <p className="text-xs text-slate-400 mb-1">Before AI Integration</p>
                  <div className="flex items-end gap-2">
                    <p className="text-2xl font-bold text-slate-400">
                      {metric.before}
                      <span className="text-sm">{metric.unit}</span>
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-2 text-cyan-400"
                >
                  <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </motion.div>

                {/* After */}
                <div>
                  <p className="text-xs text-slate-400 mb-1">After AI Integration</p>
                  <div className="flex items-end gap-2">
                    <p className={`text-2xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                      <AnimatedCounter from={metric.before} to={metric.after} unit={metric.unit} />
                    </p>
                  </div>
                </div>
              </div>

              {/* Improvement badge */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${metric.color}/20 border border-${metric.color.split('-')[1]}-500/30`}
              >
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span className="text-xs font-semibold text-green-400">
                  {improvement}% {isReduction ? 'reduction' : 'improvement'}
                </span>
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
