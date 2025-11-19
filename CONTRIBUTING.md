# Contributing to Automated Theorem Prover

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

Be respectful, constructive, and professional in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. Create a new issue with:
   - Clear, descriptive title
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, Node version, app version)

### Suggesting Features

1. Check if the feature has been suggested
2. Create an issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Possible implementation approach

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages
6. Push to your fork
7. Create a Pull Request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/your-username/automated-theorem-prover.git
cd automated-theorem-prover

# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests (when available)
npm test
```

## Code Style

- Follow TypeScript best practices
- Use ESLint configuration provided
- Format code consistently
- Add comments for complex logic
- Use meaningful variable names

### TypeScript Guidelines

- Use strict type checking
- Avoid `any` type when possible
- Define interfaces for complex objects
- Export types that are used across files

### React Guidelines

- Use functional components
- Use hooks appropriately
- Keep components small and focused
- Extract reusable logic into custom hooks

## Project Structure

```
src/
├── core/          # Theorem prover engine (pure logic)
├── main/          # Electron main process
└── renderer/      # React UI components
```

### Adding New Features

#### Core Engine Changes

If modifying the theorem prover:
1. Update types in `src/core/types.ts`
2. Add functionality in appropriate module
3. Ensure backward compatibility
4. Add examples in `examples/`

#### UI Changes

If modifying the interface:
1. Maintain Windows 11 design consistency
2. Ensure responsive layout
3. Test with various input sizes
4. Update user guide if needed

## Testing

Currently, manual testing is required:

1. Test basic functionality:
   - Prove theorem mode
   - Check tautology mode
   - Check satisfiability mode

2. Test edge cases:
   - Empty inputs
   - Invalid syntax
   - Complex formulas
   - Large proofs

3. Test file operations:
   - Save files
   - Open files
   - Clear workspace

## Documentation

Update documentation when:
- Adding new features
- Changing behavior
- Fixing significant bugs
- Modifying UI

### Documentation Files

- `README.md` - Technical overview
- `USER_GUIDE.md` - User instructions
- `BUILD_INSTRUCTIONS.md` - Build process
- `CHANGELOG.md` - Version history

## Commit Messages

Use clear, descriptive commit messages:

```
feat: Add support for first-order logic
fix: Correct resolution algorithm edge case
docs: Update user guide with new examples
style: Format code according to ESLint rules
refactor: Simplify CNF conversion logic
test: Add unit tests for parser
chore: Update dependencies
```

## Pull Request Process

1. Update documentation
2. Add examples if applicable
3. Ensure all features work
4. Update CHANGELOG.md
5. Request review

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Code refactoring

## Testing
Describe testing performed

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] Changes are backward compatible
- [ ] Examples added/updated
```

## Release Process

Releases are created by maintainers:

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create git tag: `git tag v1.0.1`
4. Push tag: `git push origin v1.0.1`
5. Build release: `npm run package`
6. Create GitHub release with binaries

## Areas Needing Contribution

Priority areas for contribution:

1. **First-order logic support**
   - Quantifiers (∀, ∃)
   - Predicates
   - Functions

2. **Additional proof methods**
   - Natural deduction
   - Tableaux method
   - Sequent calculus

3. **Testing infrastructure**
   - Unit tests for core engine
   - Integration tests
   - UI tests

4. **Documentation**
   - Video tutorials
   - More examples
   - API documentation

5. **Features**
   - Proof export (LaTeX, PDF)
   - Proof visualization
   - Dark mode
   - Localization

## Questions?

Open an issue with the "question" label or contact maintainers.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
