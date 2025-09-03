# Contributing to Switchboard Inspector Demo

Thank you for your interest in contributing to the Switchboard Inspector Demo! This project is a demonstration Progressive Web App for electrical switchboard thermal inspections.

## 🚀 Getting Started

### Prerequisites
- Modern web browser with PWA support
- Basic knowledge of HTML, CSS, and JavaScript
- Git for version control

### Local Development Setup
1. Fork the repository
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/switchboard-demo.git
   cd switchboard-demo
   ```
3. Start a local server (required for PWA features):
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server -p 8000
   ```
4. Open `http://localhost:8000` in your browser

## 📋 How to Contribute

### Reporting Issues
- Use the GitHub Issues tab to report bugs or suggest features
- Provide clear steps to reproduce any bugs
- Include browser information and screenshots when relevant

### Submitting Changes
1. Create a new branch for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Make your changes following the coding standards below
3. Test your changes thoroughly
4. Commit with clear, descriptive messages:
   ```bash
   git commit -m "Add: Brief description of your changes"
   ```
5. Push to your fork and submit a Pull Request

## 🎯 Areas for Contribution

### High Priority
- **Mobile UX improvements**: Better responsive design and touch interactions
- **Accessibility**: WCAG 2.1 AA compliance improvements
- **Performance**: Optimization for low-end devices
- **PWA features**: Enhanced offline capabilities

### Medium Priority
- **Additional inspection types**: New equipment categories
- **Enhanced AI recommendations**: More sophisticated analysis
- **Internationalization**: Multi-language support
- **Testing**: Unit and integration tests

### Low Priority
- **Visual enhancements**: UI/UX improvements
- **Documentation**: Additional guides and examples
- **Code refactoring**: Improved code organization

## 💻 Coding Standards

### JavaScript
- Use ES6+ features where appropriate
- Follow consistent naming conventions (camelCase for variables/functions)
- Add comments for complex logic
- Keep functions focused and small

### CSS
- Use CSS Grid and Flexbox for layouts
- Follow mobile-first responsive design
- Use CSS custom properties for theming
- Maintain consistent spacing and naming

### HTML
- Use semantic HTML5 elements
- Ensure accessibility with proper ARIA labels
- Optimize for mobile devices
- Follow PWA best practices

## 🧪 Testing

### Manual Testing Checklist
- [ ] App loads correctly on mobile and desktop
- [ ] All navigation flows work properly
- [ ] Camera functionality works (or gracefully degrades)
- [ ] PWA installation works
- [ ] Offline functionality works
- [ ] All forms validate properly

### Browser Testing
Test on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (iOS 11.3+)
- Mobile browsers

## 📱 PWA Considerations

When making changes, ensure:
- Service worker continues to function
- App remains installable
- Offline functionality is preserved
- Performance remains optimal

## 🎨 Design Guidelines

- Maintain the professional, enterprise appearance
- Follow the existing color scheme and typography
- Ensure touch targets are at least 48px
- Keep the interface clean and intuitive

## 📄 Documentation

When adding features:
- Update the README.md if needed
- Add inline code comments
- Update this CONTRIBUTING.md if the process changes

## 🤝 Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Maintain a professional tone

## 📞 Getting Help

- Open an issue for questions about the codebase
- Check existing issues and pull requests first
- Provide context and details when asking for help

## 🏷️ Commit Message Guidelines

Use clear, descriptive commit messages:
- `Add: New feature or functionality`
- `Fix: Bug fixes`
- `Update: Changes to existing features`
- `Refactor: Code improvements without functional changes`
- `Docs: Documentation updates`

## 📋 Pull Request Template

When submitting a PR, include:
- Clear description of changes
- Screenshots for UI changes
- Testing steps performed
- Any breaking changes noted

---

Thank you for contributing to making this demo better! 🎉
