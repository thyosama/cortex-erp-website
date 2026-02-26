import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Brain, BarChart3, Shield, Clock } from 'lucide-react';

/**
 * Benefits Grid Component
 * 
 * Design: 6 benefit cards in 2x3 grid
 * - Each card has icon, title, description, and metric
 * - Staggered entrance animation
 * - Hover effects with scale and shadow
 */

const benefits = [
  {
    icon: TrendingUp,
    title: 'Increased Efficiency',
    description: 'Automate repetitive tasks and streamline business processes',
    metric: '40% faster',
    color: 'from-green-500 to-emerald-500',
    borderColor: 'border-green-500/30',
  },
  {
    icon: Zap,
    title: 'Cost Reduction',
    description: 'Lower operational expenses through intelligent automation',
    metric: '35% savings',
    color: 'from-yellow-500 to-orange-500',
    borderColor: 'border-yellow-500/30',
  },
  {
    icon: Brain,
    title: 'Better Decisions',
    description: 'Data-driven insights for smarter business decisions',
    metric: '50% improvement',
    color: 'from-purple-500 to-pink-500',
    borderColor: 'border-purple-500/30',
  },
  {
    icon: BarChart3,
    title: 'Improved Accuracy',
    description: 'Reduce human errors and ensure data consistency',
    metric: '99.2% accuracy',
    color: 'from-blue-500 to-cyan-500',
    borderColor: 'border-blue-500/30',
  },
  {
    icon: Clock,
    title: 'Real-time Visibility',
    description: 'Monitor operations and performance in real-time',
    metric: 'Live updates',
    color: 'from-indigo-500 to-blue-500',
    borderColor: 'border-indigo-500/30',
  },
  {
    icon: Shield,
    title: 'Enhanced Security',
    description: 'AI-powered threat detection and compliance monitoring',
    metric: 'Advanced protection',
    color: 'from-red-500 to-rose-500',
    borderColor: 'border-red-500/30',
  },
];

export default function BenefitsGrid() {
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
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {benefits.map((benefit, idx) => {
        const Icon = benefit.icon;
        return (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className={`group relative p-8 rounded-xl border ${benefit.borderColor} bg-gradient-to-br ${benefit.color}/5 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-${benefit.color.split('-')[1]}-500/20`}
          >
            {/* Background gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${benefit.color} mb-4`}
              >
                <Icon className="w-6 h-6 text-white" />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-2 text-white">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                {benefit.description}
              </p>

              {/* Metric */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-sm text-slate-400">Key Metric</p>
                <p className={`text-lg font-bold bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`}>
                  {benefit.metric}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
