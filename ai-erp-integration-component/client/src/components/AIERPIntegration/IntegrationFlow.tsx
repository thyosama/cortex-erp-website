import React from 'react';
import { motion } from 'framer-motion';
import { Database, Brain, ArrowRight, Zap } from 'lucide-react';

/**
 * Integration Flow Component
 * 
 * Design: Shows the flow of data from ERP to AI and back
 * - Left side: ERP system visualization
 * - Center: Animated connection lines showing data flow
 * - Right side: AI processing visualization
 * - Smooth animations on scroll
 */

export default function IntegrationFlow() {
  const flowVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  const flowLineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 2, ease: 'easeInOut' },
    },
  };

  return (
    <motion.div
      variants={flowVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center"
    >
      {/* ERP System */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30 rounded-2xl p-8 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-emerald-500/30 rounded-lg">
              <Database className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-emerald-300">ERP System</h3>
          </div>
          <p className="text-slate-300 mb-6">
            Centralized business data including finance, HR, supply chain, and operations
          </p>
          <div className="space-y-3">
            {['Financial Data', 'Inventory', 'Sales Orders', 'HR Records'].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Connection Flow */}
      <motion.div variants={itemVariants} className="flex flex-col items-center justify-center gap-4">
        {/* Arrow down for mobile, right for desktop */}
        <div className="hidden lg:flex flex-col items-center gap-4">
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
            className="flex items-center gap-2 text-cyan-400"
          >
            <ArrowRight className="w-6 h-6" />
            <span className="text-sm font-semibold">Data Flow</span>
          </motion.div>
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
          />
          <motion.div
            animate={{ x: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5, repeatType: 'loop' }}
            className="flex items-center gap-2 text-blue-400"
          >
            <span className="text-sm font-semibold">Insights</span>
            <ArrowRight className="w-6 h-6" />
          </motion.div>
        </div>

        {/* Arrow down for mobile */}
        <div className="lg:hidden flex flex-col items-center gap-4">
          <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
            className="flex flex-col items-center gap-2 text-cyan-400"
          >
            <span className="text-sm font-semibold">Processing</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </div>

        {/* Processing indicator */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full"
        >
          <Zap className="w-6 h-6 text-cyan-400" />
        </motion.div>
      </motion.div>

      {/* AI Processing */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="bg-gradient-to-br from-purple-500/20 to-pink-600/10 border border-purple-500/30 rounded-2xl p-8 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-purple-500/30 rounded-lg">
              <Brain className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-purple-300">AI Intelligence</h3>
          </div>
          <p className="text-slate-300 mb-6">
            Advanced machine learning and predictive analytics for intelligent decision-making
          </p>
          <div className="space-y-3">
            {['Predictive Analytics', 'Anomaly Detection', 'Recommendations', 'Automation'].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                <div className="w-2 h-2 rounded-full bg-purple-400" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
