/**
 * Parser for logical formulas
 * Supports propositional logic with operators: AND, OR, NOT, IMPLIES (=>), IFF (<=>)
 */

import { Formula, LogicalOperator } from './types';

export class FormulaParser {
  private tokens: string[] = [];
  private position: number = 0;

  parse(input: string): Formula {
    this.tokens = this.tokenize(input);
    this.position = 0;
    return this.parseExpression();
  }

  private tokenize(input: string): string[] {
    const tokens: string[] = [];
    let current = '';

    for (let i = 0; i < input.length; i++) {
      const char = input[i];

      if (char === ' ') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        continue;
      }

      if (char === '(' || char === ')') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push(char);
      } else if (char === '&' || char === '|' || char === '!' || char === '~') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push(char);
      } else if (char === '=' && i + 1 < input.length && input[i + 1] === '>') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push('=>');
        i++;
      } else if (char === '<' && i + 2 < input.length && input[i + 1] === '=' && input[i + 2] === '>') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push('<=>');
        i += 2;
      } else {
        current += char;
      }
    }

    if (current) {
      tokens.push(current);
    }

    return tokens;
  }

  private parseExpression(): Formula {
    return this.parseIff();
  }

  private parseIff(): Formula {
    let left = this.parseImplies();

    while (this.match('<=>')) {
      const right = this.parseImplies();
      left = {
        type: 'OPERATOR',
        operator: 'IFF',
        left,
        right
      };
    }

    return left;
  }

  private parseImplies(): Formula {
    let left = this.parseOr();

    while (this.match('=>')) {
      const right = this.parseOr();
      left = {
        type: 'OPERATOR',
        operator: 'IMPLIES',
        left,
        right
      };
    }

    return left;
  }

  private parseOr(): Formula {
    let left = this.parseAnd();

    while (this.match('|')) {
      const right = this.parseAnd();
      left = {
        type: 'OPERATOR',
        operator: 'OR',
        left,
        right
      };
    }

    return left;
  }

  private parseAnd(): Formula {
    let left = this.parseNot();

    while (this.match('&')) {
      const right = this.parseNot();
      left = {
        type: 'OPERATOR',
        operator: 'AND',
        left,
        right
      };
    }

    return left;
  }

  private parseNot(): Formula {
    if (this.match('!') || this.match('~')) {
      const operand = this.parseNot();
      return {
        type: 'OPERATOR',
        operator: 'NOT',
        left: operand
      };
    }

    return this.parsePrimary();
  }

  private parsePrimary(): Formula {
    if (this.match('(')) {
      const expr = this.parseExpression();
      if (!this.match(')')) {
        throw new Error('Expected closing parenthesis');
      }
      return expr;
    }

    const token = this.consume();
    if (!token) {
      throw new Error('Unexpected end of input');
    }

    return {
      type: 'LITERAL',
      variable: token,
      negated: false
    };
  }

  private match(expected: string): boolean {
    if (this.position < this.tokens.length && this.tokens[this.position] === expected) {
      this.position++;
      return true;
    }
    return false;
  }

  private consume(): string | null {
    if (this.position < this.tokens.length) {
      return this.tokens[this.position++];
    }
    return null;
  }
}
