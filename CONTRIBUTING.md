# Contributing to @filozone/foc-devnet-info

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/FilOzone/foc-devnet-info.git
   cd foc-devnet-info
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start a foc-devnet instance (for testing):**
   ```bash
   foc-devnet start
   ```

## Project Structure

```
foc-devnet-info/
├── src/
│   ├── index.js         # Main library exports
│   └── schema.js        # Zod validation schemas
├── package.json         # Package metadata
├── README.md           # User documentation
├── LICENSE             # MIT License
├── examples/           # Example usage scripts
│   ├── read-devnet.js
│   └── synapse-integration.js
└── test/               # Test files
    └── basic.test.js
```

## Making Changes

### Code Style

- Use ES modules (`import`/`export`)
- Follow existing code formatting
- Include JSDoc comments for all public functions
- Keep functions focused and well-documented

### Adding New Features

1. **Add the function to `index.js`** with comprehensive JSDoc
2. **Include examples** in the JSDoc comments
3. **Add tests** in `test/basic.test.js`
4. **Update README.md** with API documentation
5. **Create an example** in `examples/` if appropriate

### Example Function Template

```javascript
/**
 * Brief description of what the function does.
 * 
 * @param {object} devnetInfo - The devnet info object returned from loadDevnetInfo()
 * @param {string} paramName - Description of parameter
 * @returns {type} Description of return value
 * @throws {Error} When this error occurs
 * 
 * @example
 * import { loadDevnetInfo, myNewFunction } from '@filozone/foc-devnet-info';
 * 
 * const devnetInfo = loadDevnetInfo();
 * const result = myNewFunction(devnetInfo, 'example');
 * console.log(result);
 */
export function myNewFunction(devnetInfo, paramName) {
  // Implementation
}
```

## Testing

### Run Tests

```bash
npm test
```

### Manual Testing

```bash
# Test example scripts
npm run example

# Or run specific examples
node examples/read-devnet.js
node examples/synapse-integration.js
```

### Testing Checklist

- [ ] All existing tests pass
- [ ] New tests added for new features
- [ ] Examples run without errors
- [ ] Documentation is updated

## Schema Changes

If you need to modify the validation schema (`schema.js`):

1. **Update the Zod schema** to reflect the new structure
2. **Update the JSDoc comments** describing the data structure
3. **Update README.md** data structure section
4. **Consider versioning** if this is a breaking change
5. **Coordinate with foc-devnet team** to ensure compatibility

## Pull Request Process

1. **Fork the repository** and create a branch from `main`
2. **Make your changes** following the guidelines above
3. **Test thoroughly** on your local machine
4. **Update documentation** to reflect your changes
5. **Submit a pull request** with a clear description of changes

### Pull Request Checklist

- [ ] Code follows project conventions
- [ ] All tests pass
- [ ] Documentation is updated
- [ ] Examples are provided (if applicable)
- [ ] Commit messages are clear and descriptive
- [ ] No unrelated changes included

## Reporting Issues

### Bug Reports

Please include:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details (Node version, OS, etc.)
- Sample devnet-info.json (if relevant)

### Feature Requests

Please include:
- Clear description of the feature
- Use case and motivation
- Example API you'd like to see
- Any alternatives you've considered

## Questions?

- **GitHub Issues:** For bugs and feature requests
- **Discussions:** For questions and general discussion
- **Documentation:** Check README.md first

## Code of Conduct

This project follows the [Contributor Covenant](https://www.contributor-covenant.org/) code of conduct. Please be respectful and constructive in all interactions.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Release Process

(For maintainers)

1. Update version in `package.json`
2. Update CHANGELOG section in `README.md`
3. Commit changes: `git commit -am "Release v1.x.x"`
4. Create tag: `git tag v1.x.x`
5. Push: `git push && git push --tags`
6. Publish: `npm publish`

## Getting Help

If you need help with your contribution:
- Check existing issues and pull requests
- Review the examples in the `examples/` directory
- Ask in a GitHub Discussion
- Reference the [foc-devnet documentation](https://github.com/FilOzone/foc-devnet)

Thank you for contributing to @filozone/foc-devnet-info! 🎉
