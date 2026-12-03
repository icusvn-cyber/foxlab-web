export interface FaultCase {
  id: number;
  code: string;
  title: string;
  category: 'sneaker' | 'luxury-bag' | 'leather-shoe' | 'leather-apparel';
  categoryLabel: string;
  item: string;
  severity: 'mild' | 'moderate' | 'severe' | 'critical';
  severityLabel: string;
  rootCause: string;
  chemicalUsed: string;
  turnaround: string;
  solution: string;
  successRate: string;
}

import faultCases from '../content/fault-cases.json';

export const FAULT_CATEGORIES = faultCases.categories;
export const HUNDRED_FAULT_CASES = faultCases.items as FaultCase[];
