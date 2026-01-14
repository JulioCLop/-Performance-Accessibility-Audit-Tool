# Performance + Accessibility Audit Tool

A lightweight React.js dashboard for auditing website performance and accessibility, providing actionable fixes (not vague suggestions).

## Features

- **Performance Auditing**: Analyze key performance metrics including:
  - First Contentful Paint (FCP)
  - Largest Contentful Paint (LCP)
  - Time to Interactive (TTI)
  - Total Blocking Time (TBT)
  - Cumulative Layout Shift (CLS)
  - Speed Index

- **Accessibility Auditing**: Check WCAG 2.1 compliance including:
  - Color contrast ratios
  - ARIA labels and screen reader support
  - Keyboard navigation
  - Alt text coverage
  - Form accessibility
  - Heading hierarchy

- **Actionable Fixes**: Each issue comes with:
  - Priority level (High/Medium/Low)
  - Impact assessment
  - Clear description of the problem
  - Specific action steps
  - Code examples showing before/after

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Check for linting errors
- `npm run lint:fix` - Fix linting errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Usage

1. Select either the **Performance** or **Accessibility** tab
2. Enter a URL to audit
3. Click "Run Audit" or press Enter
4. Review the metrics and actionable fixes
5. Implement the suggested fixes in your codebase

## Project Structure

```
src/
  ├── components/
  │   ├── __tests__/            # Component test files
  │   │   ├── Dashboard.test.js
  │   │   └── PerformanceAudit.test.js
  │   ├── Dashboard.js          # Main dashboard with tabs
  │   ├── PerformanceAudit.js   # Performance audit component
  │   ├── AccessibilityAudit.js # Accessibility audit component
  │   ├── Dashboard.css
  │   └── Audit.css
  ├── utils/
  │   ├── performanceAudit.js   # Performance audit logic
  │   ├── accessibilityAudit.js # Accessibility audit logic
  │   └── webVitals.js          # Web Vitals reporting
  ├── App.js
  ├── App.css
  ├── index.js
  ├── index.css
  └── setupTests.js             # Jest setup with testing-library
```

## Technology Stack

### Core Dependencies
- **React 18.2.0** - UI library
- **React DOM 18.2.0** - React rendering
- **Create React App 5.0.1** - Build tooling and configuration
- **PropTypes** - Runtime type checking for React props
- **Axios** - HTTP client for API requests

### Development Tools
- **ESLint** - Code linting with React and Prettier integration
- **Prettier** - Code formatting
- **Jest** - Testing framework (included with CRA)
- **React Testing Library** - Component testing utilities
- **Web Vitals** - Performance metrics collection

### Code Quality
- ESLint configuration with React hooks rules
- Prettier for consistent code formatting
- EditorConfig for consistent editor settings
- Jest configuration with coverage thresholds

## Notes

This is a demonstration tool that simulates audit results. For production use, you would integrate with real auditing APIs such as:
- Lighthouse API
- WebPageTest API
- axe-core for accessibility
- Custom performance monitoring tools

## License

MIT
# -Performance-Accessibility-Audit-Tool
