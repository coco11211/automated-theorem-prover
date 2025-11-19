/**
 * Resolution-based theorem prover
 */

import { CNFFormula, Clause, Literal, ProofStep, ProofResult } from './types';

export class TheoremProver {
  private clauseIdCounter = 0;
  private maxSteps = 10000;

  prove(premises: CNFFormula, conclusion: CNFFormula): ProofResult {
    const startTime = Date.now();
    this.clauseIdCounter = 0;

    // Assign IDs to all clauses
    const allClauses: Clause[] = [];

    premises.clauses.forEach(clause => {
      allClauses.push({ ...clause, id: this.clauseIdCounter++ });
    });

    // Negate the conclusion and add to clauses
    const negatedConclusion = this.negateConclusion(conclusion);
    negatedConclusion.forEach(clause => {
      allClauses.push({ ...clause, id: this.clauseIdCounter++ });
    });

    const proof: ProofStep[] = [];

    // Add initial clauses to proof
    allClauses.forEach(clause => {
      proof.push({
        step: proof.length + 1,
        clause,
        rule: 'Premise',
        description: this.clauseToString(clause)
      });
    });

    // Try to derive empty clause using resolution
    const result = this.resolutionRefutation(allClauses, proof);

    const endTime = Date.now();

    return {
      isProvable: result,
      proof: result ? proof : undefined,
      message: result
        ? 'Formula is provable (contradiction derived)'
        : 'Formula is not provable (no contradiction found)',
      timeMs: endTime - startTime
    };
  }

  private negateConclusion(conclusion: CNFFormula): Clause[] {
    // Negate each clause in the conclusion
    // For a clause (A | B | C), the negation is (!A & !B & !C)
    // which creates multiple unit clauses
    const negatedClauses: Clause[] = [];

    if (conclusion.clauses.length === 1 && conclusion.clauses[0].literals.length === 1) {
      // Single literal - just negate it
      const lit = conclusion.clauses[0].literals[0];
      negatedClauses.push({
        literals: [{ variable: lit.variable, negated: !lit.negated }],
        id: this.clauseIdCounter++
      });
    } else {
      // For complex conclusions, negate each literal
      conclusion.clauses.forEach(clause => {
        clause.literals.forEach(literal => {
          negatedClauses.push({
            literals: [{ variable: literal.variable, negated: !literal.negated }],
            id: this.clauseIdCounter++
          });
        });
      });
    }

    return negatedClauses;
  }

  private resolutionRefutation(initialClauses: Clause[], proof: ProofStep[]): boolean {
    const clauses = [...initialClauses];
    const processed = new Set<string>();

    let iterations = 0;

    while (iterations < this.maxSteps) {
      iterations++;

      // Check if we have an empty clause (contradiction)
      for (const clause of clauses) {
        if (clause.literals.length === 0) {
          return true;
        }
      }

      // Try to resolve pairs of clauses
      let newClauseAdded = false;

      for (let i = 0; i < clauses.length; i++) {
        for (let j = i + 1; j < clauses.length; j++) {
          const resolvent = this.resolve(clauses[i], clauses[j]);

          if (resolvent) {
            const clauseKey = this.getClauseKey(resolvent);

            if (!processed.has(clauseKey)) {
              processed.add(clauseKey);
              clauses.push(resolvent);

              proof.push({
                step: proof.length + 1,
                clause: resolvent,
                rule: 'Resolution',
                parents: [clauses[i].id, clauses[j].id],
                description: `Resolved ${this.clauseToString(clauses[i])} and ${this.clauseToString(clauses[j])}`
              });

              // Check if we derived empty clause
              if (resolvent.literals.length === 0) {
                return true;
              }

              newClauseAdded = true;
            }
          }
        }
      }

      if (!newClauseAdded) {
        // No new clauses can be derived
        break;
      }
    }

    return false;
  }

  private resolve(clause1: Clause, clause2: Clause): Clause | null {
    // Find complementary literals
    for (const lit1 of clause1.literals) {
      for (const lit2 of clause2.literals) {
        if (lit1.variable === lit2.variable && lit1.negated !== lit2.negated) {
          // Found complementary pair - perform resolution
          const newLiterals: Literal[] = [];

          // Add all literals from clause1 except lit1
          for (const lit of clause1.literals) {
            if (lit !== lit1) {
              newLiterals.push({ ...lit });
            }
          }

          // Add all literals from clause2 except lit2
          for (const lit of clause2.literals) {
            if (lit !== lit2) {
              // Check if literal already exists
              if (!newLiterals.some(l => l.variable === lit.variable && l.negated === lit.negated)) {
                newLiterals.push({ ...lit });
              }
            }
          }

          // Remove tautologies (A | !A)
          const hasTautology = newLiterals.some((lit, idx) =>
            newLiterals.some((lit2, idx2) =>
              idx !== idx2 && lit.variable === lit2.variable && lit.negated !== lit2.negated
            )
          );

          if (hasTautology) {
            return null;
          }

          return {
            literals: newLiterals,
            id: this.clauseIdCounter++,
            derivedFrom: [clause1.id, clause2.id]
          };
        }
      }
    }

    return null;
  }

  private getClauseKey(clause: Clause): string {
    const literals = clause.literals
      .map(lit => `${lit.negated ? '!' : ''}${lit.variable}`)
      .sort()
      .join('|');
    return literals || 'EMPTY';
  }

  private clauseToString(clause: Clause): string {
    if (clause.literals.length === 0) {
      return '⊥ (Empty clause)';
    }

    return clause.literals
      .map(lit => `${lit.negated ? '¬' : ''}${lit.variable}`)
      .join(' ∨ ');
  }
}
