/**
 * Core types for the automated theorem prover
 */

export type LogicalOperator = 'AND' | 'OR' | 'NOT' | 'IMPLIES' | 'IFF';

export interface Literal {
  variable: string;
  negated: boolean;
}

export interface Clause {
  literals: Literal[];
  id: number;
  derivedFrom?: number[];
}

export interface CNFFormula {
  clauses: Clause[];
}

export interface ProofStep {
  step: number;
  clause: Clause;
  rule: string;
  parents?: number[];
  description: string;
}

export interface ProofResult {
  isProvable: boolean;
  proof?: ProofStep[];
  message: string;
  timeMs: number;
}

export interface Formula {
  type: 'LITERAL' | 'OPERATOR';
  operator?: LogicalOperator;
  variable?: string;
  negated?: boolean;
  left?: Formula;
  right?: Formula;
}
