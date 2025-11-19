/**
 * Converts logical formulas to Conjunctive Normal Form (CNF)
 */

import { Formula, CNFFormula, Clause, Literal } from './types';

export class CNFConverter {
  private clauseIdCounter = 0;

  convert(formula: Formula): CNFFormula {
    this.clauseIdCounter = 0;

    // Step 1: Eliminate IFF and IMPLIES
    let transformed = this.eliminateIffImplies(formula);

    // Step 2: Move NOT inward (De Morgan's laws)
    transformed = this.moveNotInward(transformed);

    // Step 3: Distribute OR over AND
    transformed = this.distributeOrOverAnd(transformed);

    // Step 4: Convert to clause form
    const clauses = this.extractClauses(transformed);

    return { clauses };
  }

  private eliminateIffImplies(formula: Formula): Formula {
    if (formula.type === 'LITERAL') {
      return formula;
    }

    const left = formula.left ? this.eliminateIffImplies(formula.left) : undefined;
    const right = formula.right ? this.eliminateIffImplies(formula.right) : undefined;

    switch (formula.operator) {
      case 'IFF':
        // A <=> B becomes (A => B) & (B => A)
        // which becomes (!A | B) & (!B | A)
        return {
          type: 'OPERATOR',
          operator: 'AND',
          left: {
            type: 'OPERATOR',
            operator: 'OR',
            left: { type: 'OPERATOR', operator: 'NOT', left },
            right
          },
          right: {
            type: 'OPERATOR',
            operator: 'OR',
            left: { type: 'OPERATOR', operator: 'NOT', left: right },
            right: left
          }
        };

      case 'IMPLIES':
        // A => B becomes !A | B
        return {
          type: 'OPERATOR',
          operator: 'OR',
          left: { type: 'OPERATOR', operator: 'NOT', left },
          right
        };

      default:
        return {
          type: 'OPERATOR',
          operator: formula.operator,
          left,
          right
        };
    }
  }

  private moveNotInward(formula: Formula): Formula {
    if (formula.type === 'LITERAL') {
      return formula;
    }

    if (formula.operator === 'NOT') {
      const operand = formula.left!;

      if (operand.type === 'LITERAL') {
        return {
          type: 'LITERAL',
          variable: operand.variable!,
          negated: !operand.negated
        };
      }

      switch (operand.operator) {
        case 'NOT':
          return this.moveNotInward(operand.left!);

        case 'AND':
          // !(A & B) becomes !A | !B
          return this.moveNotInward({
            type: 'OPERATOR',
            operator: 'OR',
            left: { type: 'OPERATOR', operator: 'NOT', left: operand.left },
            right: { type: 'OPERATOR', operator: 'NOT', left: operand.right }
          });

        case 'OR':
          // !(A | B) becomes !A & !B
          return this.moveNotInward({
            type: 'OPERATOR',
            operator: 'AND',
            left: { type: 'OPERATOR', operator: 'NOT', left: operand.left },
            right: { type: 'OPERATOR', operator: 'NOT', left: operand.right }
          });

        default:
          return formula;
      }
    }

    return {
      type: 'OPERATOR',
      operator: formula.operator,
      left: formula.left ? this.moveNotInward(formula.left) : undefined,
      right: formula.right ? this.moveNotInward(formula.right) : undefined
    };
  }

  private distributeOrOverAnd(formula: Formula): Formula {
    if (formula.type === 'LITERAL') {
      return formula;
    }

    if (formula.operator !== 'OR') {
      return {
        type: 'OPERATOR',
        operator: formula.operator,
        left: formula.left ? this.distributeOrOverAnd(formula.left) : undefined,
        right: formula.right ? this.distributeOrOverAnd(formula.right) : undefined
      };
    }

    const left = this.distributeOrOverAnd(formula.left!);
    const right = this.distributeOrOverAnd(formula.right!);

    // (A & B) | C becomes (A | C) & (B | C)
    if (left.type === 'OPERATOR' && left.operator === 'AND') {
      return this.distributeOrOverAnd({
        type: 'OPERATOR',
        operator: 'AND',
        left: {
          type: 'OPERATOR',
          operator: 'OR',
          left: left.left,
          right
        },
        right: {
          type: 'OPERATOR',
          operator: 'OR',
          left: left.right,
          right
        }
      });
    }

    // C | (A & B) becomes (C | A) & (C | B)
    if (right.type === 'OPERATOR' && right.operator === 'AND') {
      return this.distributeOrOverAnd({
        type: 'OPERATOR',
        operator: 'AND',
        left: {
          type: 'OPERATOR',
          operator: 'OR',
          left,
          right: right.left
        },
        right: {
          type: 'OPERATOR',
          operator: 'OR',
          left,
          right: right.right
        }
      });
    }

    return {
      type: 'OPERATOR',
      operator: 'OR',
      left,
      right
    };
  }

  private extractClauses(formula: Formula): Clause[] {
    if (formula.type === 'OPERATOR' && formula.operator === 'AND') {
      const leftClauses = this.extractClauses(formula.left!);
      const rightClauses = this.extractClauses(formula.right!);
      return [...leftClauses, ...rightClauses];
    }

    // Single clause
    const literals = this.extractLiterals(formula);
    return [{
      literals,
      id: this.clauseIdCounter++
    }];
  }

  private extractLiterals(formula: Formula): Literal[] {
    if (formula.type === 'LITERAL') {
      return [{
        variable: formula.variable!,
        negated: formula.negated || false
      }];
    }

    if (formula.operator === 'OR') {
      const leftLiterals = this.extractLiterals(formula.left!);
      const rightLiterals = this.extractLiterals(formula.right!);
      return [...leftLiterals, ...rightLiterals];
    }

    return [];
  }
}
