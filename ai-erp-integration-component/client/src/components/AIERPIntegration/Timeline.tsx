import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Timeline Component
 * 
 * Design: Vertical timeline showing AI-ERP workflow steps
 * - Animated progress indicator
 * - Interactive step details
 * - Staggered entrance animations
 */

const timelineSteps = [
  {
    title: 'Data Collection',
    description: 'ERP system collects and aggregates data from all business processes',
    details: [
      'Real-time data ingestion from all ERP modules',
      'Data validation and quality checks',
      'Centralized data repository creation',
    ],
  },
  {
    title: 'Data Processing',
    description: 'AI systems process and prepare data for analysis',
    details: [
      'Data cleaning and normalization',
      'Feature engineering and transformation',
      'Outlier detection and handling',
    ],
  },
  {
    title: 'AI Analysis',
    description: 'Machine learning models analyze patterns and generate insights',
    details: [
      'Pattern recognition and trend analysis',
      'Predictive modeling and forecasting',
      'Anomaly detection and alerts',
    ],
  },
  {
    title: 'Insight Generation',
    description: 'Convert analysis into actionable business recommendations',
    details: [
      'Intelligent recommendations generation',
      'Risk assessment and mitigation',
      'Opportunity identification',
    ],
  },
  {
    title: 'Action & Automation',
    description: 'Implement recommendations and automate workflows',
    details: [
      'Automated process execution',
      'Workflow optimization',
      'Real-time decision support',
    ],
  },
  {
    title: 'Continuous Learning',
    description: 'AI models learn from outcomes and improve over time',
    details: [
      'Model performance monitoring',
      'Continuous model refinement',
      'Feedback loop integration',
    ],
  },
];

export default function Timeline() {
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="relative"
    >
      {/* Vertical line */}
      <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-emerald-500 hidden md:block" />

      {/* Timeline steps */}
      <div className="space-y-8">
        {timelineSteps.map((step, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="relative pl-0 md:pl-32"
          >
            {/* Timeline dot */}
            <motion.div
              whileHover={{ scale: 1.2 }}
              className="absolute left-0 md:left-0 top-0 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-20 blur-lg" />
              <div className="relative w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-cyan-500 bg-slate-900 flex items-center justify-center">
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-white font-bold text-xs md:text-sm">{idx + 1}</span>
                </div>
              </div>
            </motion.div>

            {/* Content card */}
            <motion.div
              onClick={() => setExpandedStep(expandedStep === idx ? null : idx)}
              className="cursor-pointer p-6 rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base">
                    {step.description}
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: expandedStep === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="ml-4 flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-cyan-400" />
                </motion.div>
              </div>

              {/* Expandable details */}
              <motion.div
                initial={false}
                animate={{
                  height: expandedStep === idx ? 'auto' : 0,
                  opacity: expandedStep === idx ? 1 : 0,
                  marginTop: expandedStep === idx ? 16 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 border-t border-slate-700/50 space-y-2">
                  {step.details.map((detail, detailIdx) => (
                    <motion.div
                      key={detailIdx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: detailIdx * 0.1 }}
                      className="flex items-start gap-3 text-slate-300 text-sm"
                    >
                      <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                      <span>{detail}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Bottom gradient */}
      <div className="absolute -bottom-20 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-slate-900/50 pointer-events-none" />
    </motion.div>
  );
}
