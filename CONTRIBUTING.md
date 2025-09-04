# Contributing to MapSpot

Thank you for your interest in contributing to MapSpot! 🎉

## Ways to Contribute

- 🐛 **Bug Reports**: Found a bug? Let us know!
- 💡 **Feature Requests**: Have a cool idea? We'd love to hear it!
- 📝 **Documentation**: Help improve our docs
- 🛠️ **Code**: Submit bug fixes or new features
- 🎨 **Design**: Improve UI/UX
- 🧪 **Testing**: Help us test new features

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/themehrankhan/mapspot.git
   cd mapspot
   ```
3. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
4. **Start development**
   ```bash
   npm run dev
   ```

## Development Guidelines

### Code Style
- Use TypeScript for new frontend code
- Follow existing code formatting
- Add comments for complex logic
- Keep functions small and focused

### Commit Messages
Use conventional commits:
- `feat: add new feature`
- `fix: resolve bug`
- `docs: update documentation`
- `style: formatting changes`
- `refactor: code restructuring`
- `test: add or update tests`

### Pull Request Process

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. **Make your changes**
3. **Test your changes**
   ```bash
   npm run build
   npm run test
   ```
4. **Commit with clear messages**
5. **Push to your fork**
6. **Create a Pull Request**

### Pull Request Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Changes tested locally
- [ ] Documentation updated if needed
- [ ] No breaking changes (or clearly documented)

## Development Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- tmux (for development)
- Docker (for testing deployment)

### Environment
```bash
# Development servers
npm run dev          # Starts tmux with backend + frontend

# Docker testing
npm run docker:build # Build containers
npm run docker:up    # Start containers
```

## Reporting Issues

When reporting bugs, please include:

- **Environment**: OS, Node.js version, browser
- **Steps to reproduce**: Clear step-by-step instructions
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Screenshots**: If applicable

## Feature Requests

For feature requests, please describe:

- **Problem**: What problem does this solve?
- **Solution**: Proposed solution
- **Alternatives**: Other solutions considered
- **Additional context**: Any other relevant information

## Questions?

- 💬 Open a [Discussion](https://github.com/themehrankhan/mapspot/discussions)
- 📧 Email: your.email@example.com
- 🐛 Report bugs via [Issues](https://github.com/themehrankhan/mapspot/issues)

Thank you for helping make MapSpot better! 🙏
