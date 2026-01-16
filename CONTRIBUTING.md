# Contributing to Verity

Thank you for your interest in contributing to Verity! This document provides guidelines and instructions for contributing.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/verity.git
   cd verity
   ```
3. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+ and npm/pnpm
- Python 3.12+
- Git

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd ml-backend
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
cd app
python main.py
```

## 📝 Coding Standards

### TypeScript/JavaScript
- Use TypeScript strict mode
- Follow ESLint configuration
- Use functional components with hooks
- Write clear, descriptive variable names
- Add JSDoc comments for complex functions

### Python
- Follow PEP 8 style guide
- Use type hints
- Write docstrings for functions and classes
- Keep functions small and focused

### Git Commit Messages
Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting, missing semi colons, etc
refactor: code refactoring
test: adding tests
chore: maintain
```

Examples:
```
feat: add face localization heatmap
fix: resolve webcam permission issue
docs: update setup instructions
```

## 🧪 Testing

### Frontend
```bash
cd frontend
npm run test
npm run lint
```

### Backend
```bash
cd ml-backend
pytest
```

## 🔍 Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Add tests** for new features
3. **Ensure all tests pass** before submitting
4. **Update README.md** with details of changes if needed
5. **Create Pull Request** with clear description

### PR Title Format
```
[Type] Brief description

Examples:
[Feature] Add batch processing API
[Fix] Resolve memory leak in video processing
[Docs] Update installation guide
```

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested locally
- [ ] Added tests
- [ ] All tests passing

## Screenshots (if applicable)
Add screenshots here

## Related Issues
Closes #issue_number
```

## 🐛 Reporting Bugs

Use GitHub Issues with the bug template:

**Required Information:**
- OS and version
- Node.js and Python versions
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Error messages/logs

## 💡 Suggesting Features

Use GitHub Issues with the feature template:

**Include:**
- Clear use case
- Expected behavior
- Possible implementation approach
- Why this feature would be useful

## 📚 Documentation

- Update relevant documentation
- Add code comments for complex logic
- Update DESIGN.md for UI changes
- Update spec.md for architectural changes

## 🎨 Design Guidelines

Follow our design system in [DESIGN.md](DESIGN.md):
- Use design tokens (colors, spacing)
- Maintain consistency
- Test responsive design
- Ensure accessibility (WCAG AA)

## 🔐 Security

- Never commit sensitive data (API keys, passwords)
- Use environment variables for secrets
- Report security issues privately
- Follow security best practices

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## ❓ Questions?

- Open a GitHub Discussion
- Check existing Issues and PRs
- Review documentation

## 🙏 Thank You!

Every contribution helps make Verity better. We appreciate your time and effort!

---

**Happy coding!** 🚀
