'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart3, PieChart, LineChart } from 'lucide-react';
import './styles.css';

/**
 * AI-ERP Business Impact Component
 * 
 * Monochrome Theme - Card-based layout
 * - Each metric in its own card with complete visualization
 * - Before/After comparison with animated transitions
 * - Overall impact merged into each card
 * - Smooth, engaging animations
 */

interface ImpactMetric {
  label: string;
  before: number;
  after: number;
  unit: string;
  icon: React.ReactNode;
}

const metrics: ImpactMetric[] = [
  {
    label: 'Operational Efficiency',
    before: 60,
    after: 95,
    unit: '%',
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    label: 'Cost Reduction',
    before: 100,
    after: 62,
    unit: '%',
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    label: 'Error Rate',
    before: 8.5,
    after: 0.7,
    unit: '%',
    icon: <PieChart className="w-6 h-6" />,
  },
  {
    label: 'Decision Speed',
    before: 48,
    after: 2,
    unit: 'hrs',
    icon: <LineChart className="w-6 h-6" />,
  },
];

interface AnimatedNumberProps {
  from: number;
  to: number;
  duration?: number;
}

function AnimatedNumber({ from, to, duration = 2 }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = from + (to - from) * easeOut;
      setDisplayValue(Math.round(current * 10) / 10);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [from, to, duration]);

  return <span>{displayValue}</span>;
}

export default function AIERPImpact() {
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
    <div className="min-h-screen bg-[#000409] text-white overflow-hidden relative py-20 px-4 sm:px-6 lg:px-8">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-pink-900/10 to-blue-900/10 animate-gradient"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl font-bold mb-4 text-white"
          >
            Business Impact: AI + ERP
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-400"
          >
            Real-world transformation metrics showing the power of integrated AI and ERP systems
          </motion.p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {metrics.map((metric, idx) => {
            const improvement = ((metric.before - metric.after) / metric.before * 100).toFixed(0);
            const isReduction = metric.before > metric.after;

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group relative p-6 rounded-xl border border-slate-700 bg-slate-800/30 backdrop-blur-sm hover:border-slate-600 transition-all duration-300"
              >
                {/* Card header with icon and label */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-slate-700 group-hover:bg-slate-600 transition-colors">
                    {metric.icon}
                  </div>
                  <h3 className="font-semibold text-white text-sm">{metric.label}</h3>
                </div>

                {/* Before/After bars */}
                <div className="space-y-4 mb-6">
                  {/* Before */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-2">
                      <span>Before</span>
                      <span className="font-semibold text-slate-300">{metric.before}{metric.unit}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(metric.before / 100) * 100}%` }}
                        transition={{ duration: 1.5, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="h-full bg-slate-600 rounded-full"
                      />
                    </div>
                  </div>

                  {/* After */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-2">
                      <span>After</span>
                      <span className="font-semibold text-white">
                        <AnimatedNumber from={metric.before} to={metric.after} />{metric.unit}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(metric.after / 100) * 100}%` }}
                        transition={{ duration: 1.5, delay: idx * 0.1 + 0.3 }}
                        viewport={{ once: true }}
                        className="h-full bg-white rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-700 my-6" />

                {/* Overall Impact */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 + 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <p className="text-xs text-slate-500 mb-2">Overall Impact</p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-3xl font-bold text-white">
                      {improvement}%
                    </span>
                    <span className="text-sm text-slate-400">
                      {isReduction ? '↓' : '↑'} {isReduction ? 'Reduction' : 'Increase'}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-slate-400 mb-6">
            Ready to transform your business with AI-powered ERP?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:shadow-lg hover:shadow-white/20 transition-shadow"
          >
            Get Started
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
