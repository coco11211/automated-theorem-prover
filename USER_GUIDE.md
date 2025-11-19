# Automated Theorem Prover - User Guide

## Quick Start Guide

### Installation

1. Download the installer from the releases page
2. Run `Automated-Theorem-Prover-Setup-1.0.0.exe`
3. Follow the installation wizard
4. Launch the application from your desktop or Start menu

### Your First Proof

Let's prove a simple theorem using Modus Ponens:

**Goal**: Prove that if we know "A implies B" and "A is true", then "B must be true"

1. **Launch the application**
2. **Select "Prove Theorem" mode** (should be selected by default)
3. **Enter the first premise**:
   - In the first premise box (P1), type: `A => B`
4. **Add the second premise**:
   - Click "+ Add Premise" button
   - In the second premise box (P2), type: `A`
5. **Enter the conclusion**:
   - In the Conclusion box, type: `B`
6. **Click "▶ Prove"**

The application will display:
- ✓ Formula is provable (contradiction derived)
- A step-by-step proof showing how the conclusion follows from the premises

## Understanding the Interface

### Main Layout

The application has two main sections:

**Left Panel - Input Section**
- Mode selector (Prove Theorem / Check Tautology / Check Satisfiability)
- File operations (Open, Save, Clear)
- Premises input (in Prove mode)
- Formula/Conclusion input
- Syntax help
- Prove/Check button

**Right Panel - Result Section**
- Proof result (success/failure indicator)
- Execution time and step count
- Detailed proof steps with explanations

### Operation Modes

#### 1. Prove Theorem Mode

Use this mode when you want to prove that a conclusion logically follows from a set of premises.

**Example: Prove Disjunctive Syllogism**
- Premise 1: `A | B` (A or B is true)
- Premise 2: `!A` (A is not true)
- Conclusion: `B` (Therefore, B must be true)

**Steps**:
1. Select "Prove Theorem"
2. Enter `A | B` as first premise
3. Add premise and enter `!A`
4. Enter `B` as conclusion
5. Click "▶ Prove"

#### 2. Check Tautology Mode

Use this mode to verify if a formula is always true (a tautology).

**Example: Law of Excluded Middle**
- Formula: `A | !A` (A or not A)

This is always true regardless of what A is.

**Steps**:
1. Select "Check Tautology"
2. Enter `A | !A` in the formula box
3. Click "▶ Check"
4. Result will show ✓ Formula is provable (it's a tautology)

#### 3. Check Satisfiability Mode

Use this mode to determine if a formula can be true (is satisfiable).

**Example: Contradiction**
- Formula: `A & !A` (A and not A)

This is never true (unsatisfiable).

**Steps**:
1. Select "Check Satisfiability"
2. Enter `A & !A` in the formula box
3. Click "▶ Check"
4. Result will show ✗ Formula is unsatisfiable

## Formula Syntax Reference

### Logical Operators

| Operator | Symbols | Meaning | Example | Read as |
|----------|---------|---------|---------|---------|
| AND | `&` | Conjunction | `A & B` | "A and B" |
| OR | `\|` | Disjunction | `A \| B` | "A or B" |
| NOT | `!` or `~` | Negation | `!A` or `~A` | "not A" |
| IMPLIES | `=>` | Implication | `A => B` | "A implies B" or "if A then B" |
| IFF | `<=>` | Biconditional | `A <=> B` | "A if and only if B" |

### Grouping with Parentheses

Use parentheses `()` to control the order of operations:

- `A & B | C` might be ambiguous
- `(A & B) | C` means "(A and B) or C"
- `A & (B | C)` means "A and (B or C)"

**Best Practice**: Always use parentheses for complex formulas to avoid ambiguity.

### Variable Naming

- Variables can be any alphanumeric string
- Common convention: Use uppercase letters (A, B, C, P, Q, R)
- Multi-character variables are supported: `Rain`, `Snow`, `Cold`

### Example Formulas

**Simple**:
- `A` - Just the variable A
- `!A` - Not A
- `A & B` - A and B
- `A | B` - A or B

**Complex**:
- `(A & B) => C` - If (A and B) then C
- `!(A | B)` - Not (A or B)
- `(A => B) & (B => C)` - (If A then B) and (if B then C)
- `A <=> (B & C)` - A if and only if (B and C)

## File Operations

### Saving Your Work

1. Click the "💾 Save" button
2. Choose a location and filename
3. The file will be saved with `.atp` extension
4. File format is JSON for easy editing

**Example saved file**:
```json
{
  "premises": [
    "A => B",
    "B => C"
  ],
  "conclusion": "A => C",
  "mode": "prove"
}
```

### Opening Files

1. Click the "📂 Open" button
2. Select an `.atp` or `.json` file
3. The application will load your premises and conclusion
4. Click "▶ Prove" to run the proof again

### Clearing the Workspace

Click the "🗑️ Clear" button to:
- Remove all premises (reset to one empty premise)
- Clear the conclusion
- Clear any results

## Understanding Proof Results

### Success Result (✓)

When the prover succeeds, you'll see:

```
✓ Formula is provable (contradiction derived)
Time: 15ms  Steps: 8

Proof Steps:
1. A ∨ B (Premise)
2. ¬A (Premise)
3. B (Resolution from steps 1, 2)
...
```

**What this means**:
- Your conclusion logically follows from the premises
- The proof shows each step of reasoning
- Resolution steps show which previous steps were combined

### Failure Result (✗)

When the prover cannot prove the formula:

```
✗ Formula is not provable (no contradiction found)
```

**What this means**:
- The conclusion does not necessarily follow from the premises
- Either the conclusion is false, or more premises are needed
- The premises might be insufficient to prove the conclusion

### Reading Proof Steps

Each proof step shows:

1. **Step number**: Sequential numbering
2. **Clause**: The logical statement (using ∨ for OR, ¬ for NOT)
3. **Rule**: How this step was derived
   - "Premise": One of your input premises
   - "Resolution": Derived by combining two previous steps
4. **Parent steps**: Which previous steps were used (for Resolution)

**Example**:
```
5. C ∨ D  Resolution (from steps 2, 4)
```

This means step 5 was derived by applying resolution to steps 2 and 4.

## Common Use Cases

### 1. Verifying Logical Arguments

**Scenario**: You want to check if an argument is valid.

**Example**: "If it rains, the ground is wet. It rained. Therefore, the ground is wet."

**Input**:
- Premise 1: `Rain => Wet`
- Premise 2: `Rain`
- Conclusion: `Wet`

### 2. Checking Logical Equivalence

**Scenario**: Verify De Morgan's Law

**Input**:
- Mode: Check Tautology
- Formula: `!(A & B) <=> (!A | !B)`

If this is a tautology, the two expressions are logically equivalent.

### 3. Finding Contradictions

**Scenario**: Check if a set of statements is consistent

**Input**:
- Mode: Check Satisfiability
- Formula: `A & (A => B) & !B`

If unsatisfiable, the statements contradict each other.

### 4. Educational Use

**Scenario**: Teaching propositional logic

Use the step-by-step proof visualization to:
- Demonstrate resolution method
- Show CNF conversion
- Illustrate proof by contradiction
- Teach logical reasoning

## Advanced Features

### Multiple Premises

You can add as many premises as needed:
- Click "+ Add Premise" for each additional premise
- Each premise is combined logically (AND)
- Remove premises with the × button

### Proof Performance

The prover is optimized for speed:
- Simple proofs: < 10ms
- Complex proofs: typically < 100ms
- Maximum iterations: 10,000 (prevents infinite loops)

### CNF Conversion

Behind the scenes, the prover:
1. Converts your formulas to Conjunctive Normal Form (CNF)
2. Eliminates IFF and IMPLIES operators
3. Moves negations inward (De Morgan's laws)
4. Distributes OR over AND

You don't need to do this manually!

## Troubleshooting

### "Unexpected end of input" Error

**Cause**: Incomplete formula

**Solution**: Check that all parentheses are closed and formula is complete

### "Expected closing parenthesis" Error

**Cause**: Mismatched parentheses

**Solution**: Count your opening `(` and closing `)` parentheses

### Proof Takes Too Long

**Cause**: Very complex formula or many variables

**Solutions**:
- Simplify the formula
- Reduce number of variables
- Break into smaller sub-problems

### Formula Not Provable (But Should Be)

**Possible causes**:
1. Typo in premise or conclusion
2. Missing premise
3. Incorrect operator (e.g., using `&` instead of `=>`)

**Solution**: Double-check your formulas and logical structure

## Keyboard Shortcuts

Currently, the application uses standard system shortcuts:

- `Ctrl+S`: Might trigger save (browser-dependent)
- `Ctrl+O`: Might trigger open (browser-dependent)
- `Ctrl+A`: Select all text in input field
- `Tab`: Move between input fields

## Tips and Best Practices

1. **Start Simple**: Begin with simple formulas to get familiar with the syntax
2. **Use Parentheses**: When in doubt, add parentheses for clarity
3. **Save Frequently**: Save your work, especially for complex proofs
4. **Check Tautologies**: Use tautology mode to verify logical equivalences
5. **Study Proofs**: Read through the proof steps to understand the reasoning
6. **Test Incrementally**: Build up complex formulas step by step

## Example Problems to Try

### Basic

1. **Modus Ponens**
   - P1: `A => B`, P2: `A`, Conclusion: `B`

2. **Modus Tollens**
   - P1: `A => B`, P2: `!B`, Conclusion: `!A`

### Intermediate

3. **Hypothetical Syllogism**
   - P1: `A => B`, P2: `B => C`, Conclusion: `A => C`

4. **Constructive Dilemma**
   - P1: `A => B`, P2: `C => D`, P3: `A | C`, Conclusion: `B | D`

### Advanced

5. **Resolution Example**
   - P1: `A | B`, P2: `!B | C`, P3: `!C`, Conclusion: `A`

6. **Complex Equivalence**
   - Check Tautology: `((A => B) & (B => C)) => (A => C)`

## Getting Help

If you encounter issues:

1. Check this user guide
2. Review the README.md for technical details
3. Verify your formula syntax
4. Try simpler versions of your formula
5. Open an issue on GitHub with:
   - Your formulas
   - Expected vs actual result
   - Any error messages

## Updates and New Features

Check the GitHub repository for:
- Latest releases
- New features
- Bug fixes
- Enhancement requests

---

**Happy Theorem Proving! 🎓⚡**
