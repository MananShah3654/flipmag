# Contributing to FlipMag Platform

We love contributions! This document provides guidelines for contributing to the FlipMag digital magazine platform.

## 🚀 Getting Started

### Development Setup

1. **Fork and Clone**
```bash
git clone https://github.com/YOUR_USERNAME/flipmag-platform.git
cd flipmag-platform
```

2. **Install Dependencies**
```bash
# Frontend
cd frontend
yarn install

# Backend
cd ../backend
pip install -r requirements.txt
```

3. **Environment Setup**
```bash
# Copy example environment files
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

## 📋 Development Guidelines

### Code Style

#### Frontend (React/JavaScript)
- Use functional components with hooks
- Follow React best practices
- Use Tailwind CSS for styling
- Include proper TypeScript types when applicable

#### Backend (Python/FastAPI)
- Follow PEP 8 style guide
- Use async/await for database operations
- Include proper type hints
- Write comprehensive docstrings

### Commit Messages

Use conventional commit format:
```
type(scope): description

feat(editor): add new template category
fix(viewer): resolve page curl animation issue
docs(readme): update installation instructions
```

Types:
- `feat`: New features
- `fix`: Bug fixes
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding or modifying tests
- `chore`: Maintenance tasks

## 🎯 Feature Development

### Adding New Templates

1. **Template Structure**
```javascript
const newTemplate = {
  id: 'unique-id',
  name: 'Template Name',
  category: 'industry-category',
  thumbnail: 'thumbnail-url',
  pages: [
    {
      type: 'page-type',
      title: 'Page Title',
      backgroundImage: 'optional-background'
    }
  ]
};
```

2. **Page Types**
- `cover`: Magazine cover page
- `toc`: Table of contents
- `content`: Regular content page
- `gallery`: Image gallery page
- `shopping`: Product showcase
- Custom types as needed

3. **Adding to System**
```javascript
// In src/data/mockData.js
export const magazineTemplates = [
  ...existingTemplates,
  newTemplate
];
```

### Creating New Elements

1. **Element Definition**
```javascript
const newElement = {
  type: 'element-type',
  icon: ElementIcon,
  label: 'Display Name',
  color: 'bg-color-class'
};
```

2. **Element Rendering**
```jsx
// In MagazinePage.jsx
{element.type === 'your-element' && (
  <YourElementComponent 
    content={element.content}
    style={element.style}
  />
)}
```

3. **Properties Panel**
```jsx
// In MagazineEditor.jsx properties tab
{element.type === 'your-element' && (
  <YourElementProperties
    element={element}
    onUpdate={updateElement}
  />
)}
```

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
yarn test
```

### Backend Testing
```bash
cd backend
pytest
```

### Manual Testing Checklist

#### Editor
- [ ] Template selection works
- [ ] Element addition functions
- [ ] Text editing updates live
- [ ] Image upload works
- [ ] Properties panel updates elements
- [ ] Page management (add/delete)
- [ ] Save functionality

#### Viewer
- [ ] Page curl animation smooth
- [ ] Navigation controls work
- [ ] Fullscreen mode functions
- [ ] Zoom controls work
- [ ] Table of contents navigation
- [ ] Social sharing buttons
- [ ] Interactive hotspots clickable

## 🐛 Bug Reports

When reporting bugs, include:

### Bug Report Template
```markdown
**Description**
Brief description of the issue

**Steps to Reproduce**
1. Go to...
2. Click on...
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happened

**Screenshots**
If applicable, add screenshots

**Environment**
- Browser: [e.g. Chrome 91]
- OS: [e.g. macOS 12]
- Version: [e.g. v1.0.0]

**Additional Context**
Any other relevant information
```

## 🎨 UI/UX Guidelines

### Design Principles
- **Consistency**: Use established patterns
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Optimize for speed
- **Mobile-First**: Responsive design

### Component Guidelines
- Use Shadcn/ui components when possible
- Follow Tailwind CSS utility-first approach
- Include hover states for interactive elements
- Ensure proper contrast ratios

## 📚 Documentation

### Code Documentation
- Include JSDoc for functions
- Comment complex logic
- Document component props
- Explain business logic

### User Documentation
- Update README for new features
- Include usage examples
- Add troubleshooting guides
- Keep API docs current

## 🔄 Pull Request Process

### Before Submitting
1. **Test Thoroughly**
   - Run all tests locally
   - Test in multiple browsers
   - Verify mobile responsiveness

2. **Code Quality**
   - Follow style guidelines
   - Include proper documentation
   - No console.log statements
   - Remove commented code

3. **Performance**
   - Optimize images
   - Minimize bundle size
   - Test loading speeds

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots
Include screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

## 🏷️ Release Process

### Version Numbering
Follow semantic versioning (SemVer):
- MAJOR: Breaking changes
- MINOR: New features, backward compatible
- PATCH: Bug fixes, backward compatible

### Release Checklist
1. Update version numbers
2. Update CHANGELOG.md
3. Create release notes
4. Tag release in Git
5. Deploy to staging
6. Deploy to production

## 🤝 Community

### Communication Channels
- GitHub Issues: Bug reports and feature requests
- GitHub Discussions: General questions and ideas
- Pull Request Reviews: Code discussions

### Code of Conduct
- Be respectful and inclusive
- Provide constructive feedback
- Help newcomers learn
- Celebrate contributions

## 📞 Getting Help

### Resources
- [Documentation Wiki](wiki-link)
- [API Reference](api-docs-link)
- [Component Storybook](storybook-link)

### Contact
- GitHub Issues for bugs
- GitHub Discussions for questions
- Email: support@flipmag.com

## 🙏 Recognition

Contributors are recognized in:
- README.md contributors section
- Release notes
- Hall of Fame page

Thank you for contributing to FlipMag! 🎉