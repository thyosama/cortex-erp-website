/**
 * AI-ERP Impact Component - Export File
 * 
 * Use this file to export the component for use in other projects
 */

import React from 'react';

export { default as AIERPImpact } from './index';

// Type definitions for consuming projects
export interface ImpactMetric {
  label: string;
  before: number;
  after: number;
  unit: string;
  icon: React.ReactNode;
}

export interface AnimatedNumberProps {
  from: number;
  to: number;
  duration?: number;
}
