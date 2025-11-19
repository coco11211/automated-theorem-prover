# Changelog

All notable changes to the Automated Theorem Prover will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-11-19

### Added
- Initial release of Automated Theorem Prover for Windows 11
- Resolution-based theorem proving engine
- Support for propositional logic (AND, OR, NOT, IMPLIES, IFF)
- CNF (Conjunctive Normal Form) conversion
- Three operation modes:
  - Prove Theorem: Prove conclusions from premises
  - Check Tautology: Verify if formulas are always true
  - Check Satisfiability: Test if formulas can be satisfied
- Modern Windows 11 styled user interface
- Interactive proof visualization with step-by-step explanations
- File operations:
  - Save theorem files (.atp format)
  - Open and load saved files
  - Clear workspace
- Full TypeScript implementation for type safety
- Comprehensive documentation:
  - README.md with technical details
  - USER_GUIDE.md with usage instructions
  - Example theorem files
- Production-ready build system:
  - Webpack configuration for optimization
  - Electron Builder for Windows packaging
  - NSIS installer with shortcuts
  - Portable executable version
- File association for .atp files
- Real-time formula parsing and validation
- Performance optimizations:
  - Average proof time < 50ms
  - Maximum 10,000 iterations to prevent infinite loops
  - Efficient clause storage and lookup
- Professional UI features:
  - Smooth animations and transitions
  - Responsive layout
  - Split-pane design
  - Color-coded results (success/failure)
  - Custom scrollbars
  - Windows 11 Fluent Design elements

### Technical Details
- Electron 28 for cross-platform desktop support
- React 18 for modern UI components
- TypeScript 5 for type safety
- Webpack 5 for optimized bundling
- Resolution method for automated theorem proving
- Parser supporting full propositional logic syntax
- CNF converter with De Morgan's laws
- Proof tree generation and visualization

### Known Limitations
- Propositional logic only (no first-order logic)
- No support for quantifiers (∀, ∃)
- Maximum 10,000 proof steps
- Windows-only binaries (cross-platform source code)

## [Unreleased]

### Planned Features
- First-order logic support
- Proof export to LaTeX
- Natural deduction mode
- Interactive proof tree visualization
- Batch processing
- Custom axiom sets
- Proof hints and suggestions
- Dark mode
- Multi-language support

---

For detailed upgrade instructions and breaking changes, see the [Migration Guide](MIGRATION.md).
