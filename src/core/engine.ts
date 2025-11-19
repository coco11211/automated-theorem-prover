/**
 * Main engine that orchestrates parsing, CNF conversion, and theorem proving
 */

import { FormulaParser } from './parser';
import { CNFConverter } from './cnf-converter';
import { TheoremProver } from './prover';
import { ProofResult, CNFFormula } from './types';

export class TheoremProvingEngine {
  private parser: FormulaParser;
  private cnfConverter: CNFConverter;
  private prover: TheoremProver;

  constructor() {
    this.parser = new FormulaParser();
    this.cnfConverter = new CNFConverter();
    this.prover = new TheoremProver();
  }

  /**
   * Prove that a conclusion follows from premises
   */
  proveFromStrings(premises: string[], conclusion: string): ProofResult {
    try {
      // Parse premises
      const premiseFormulas = premises.map(p => this.parser.parse(p));

      // Convert to CNF
      const premiseCNFs = premiseFormulas.map(f => this.cnfConverter.convert(f));

      // Combine all premise clauses
      const combinedPremises: CNFFormula = {
        clauses: premiseCNFs.flatMap(cnf => cnf.clauses)
      };

      // Parse and convert conclusion
      const conclusionFormula = this.parser.parse(conclusion);
      const conclusionCNF = this.cnfConverter.convert(conclusionFormula);

      // Prove
      return this.prover.prove(combinedPremises, conclusionCNF);
    } catch (error) {
      return {
        isProvable: false,
        message: `Error: ${error instanceof Error ? error.message : String(error)}`,
        timeMs: 0
      };
    }
  }

  /**
   * Check if a formula is a tautology
   */
  checkTautology(formula: string): ProofResult {
    try {
      const parsedFormula = this.parser.parse(formula);
      const cnf = this.cnfConverter.convert(parsedFormula);

      // A formula is a tautology if its negation is unsatisfiable
      // We prove that the formula is always true by showing !formula leads to contradiction
      const emptyPremises: CNFFormula = { clauses: [] };

      return this.prover.prove(emptyPremises, cnf);
    } catch (error) {
      return {
        isProvable: false,
        message: `Error: ${error instanceof Error ? error.message : String(error)}`,
        timeMs: 0
      };
    }
  }

  /**
   * Check if a formula is satisfiable
   */
  checkSatisfiability(formula: string): { satisfiable: boolean; message: string } {
    try {
      const parsedFormula = this.parser.parse(formula);
      const cnf = this.cnfConverter.convert(parsedFormula);

      // Check if we can derive a contradiction from the formula
      const emptyConclusion: CNFFormula = { clauses: [{ literals: [], id: 0 }] };
      const result = this.prover.prove(cnf, emptyConclusion);

      return {
        satisfiable: !result.isProvable,
        message: result.isProvable ? 'Formula is unsatisfiable (contradiction found)' : 'Formula is satisfiable'
      };
    } catch (error) {
      return {
        satisfiable: false,
        message: `Error: ${error instanceof Error ? error.message : String(error)}`
      };
    }
  }
}
