import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, TrendingUp, Zap, Brain, BarChart3, Shield, Clock } from 'lucide-react';
import Hero from './Hero';
import IntegrationFlow from './IntegrationFlow';
import BenefitsGrid from './BenefitsGrid';
import Timeline from './Timeline';
import Metrics from './Metrics';
import './styles.css';

/**
 * AI-ERP Integration Component
 * 
 * Design Philosophy: Modern Data Visualization with Motion
 * - Flow & Connection: Visual pathways showing data flow from ERP to AI and back
 * - Progressive Disclosure: Information reveals through animation as user scrolls
 * - Data-Driven Aesthetics: Visual hierarchy reflects business impact
 * - Accessibility First: Clear contrast, readable typography, motion respects preferences
 * 
 * Color Palette:
 * - Primary Gradient: Deep blue (#1E40AF) to vibrant cyan (#06B6D4)
 * - Accent: Emerald green (#10B981)
 * - Neutral Base: Slate (#0F172A) for dark backgrounds
 * 
 * Typography:
 * - Display: Geist Bold 700 for headlines
 * - Body: Inter Regular 400 for descriptions
 */

export default function AIERPIntegration() {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Parallax effect for hero background
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background animated elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.div
          style={{ y: heroY }}
          className="relative"
        >
          <Hero />
        </motion.div>

        {/* Integration Flow Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                How AI Transforms ERP
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Seamless integration between AI and ERP systems creates a powerful synergy that unlocks unprecedented business value
              </p>
            </motion.div>
            <IntegrationFlow />
          </div>
        </motion.section>

        {/* Benefits Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="py-20 px-4 sm:px-6 lg:px-8 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Business Benefits
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Discover how AI-ERP integration delivers measurable improvements across your organization
              </p>
            </motion.div>
            <BenefitsGrid />
          </div>
        </motion.section>

        {/* Timeline Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Integration Workflow
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                A step-by-step process showing how data flows through the AI-ERP ecosystem
              </p>
            </motion.div>
            <Timeline />
          </div>
        </motion.section>

        {/* Metrics Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="py-20 px-4 sm:px-6 lg:px-8 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent" />
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Impact Metrics
              </h2>
              <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Real-world results from AI-ERP integration implementations
              </p>
            </motion.div>
            <Metrics />
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-12 text-center backdrop-blur-sm"
            >
              <h3 className="text-3xl font-bold mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-lg text-slate-300 mb-8">
                Integrate AI with your ERP system and unlock unprecedented efficiency and insights
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-shadow"
              >
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </motion.section>

        {/* Footer spacer */}
        <div className="h-20" />
      </div>
    </div>
  );
}
