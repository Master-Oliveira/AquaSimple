# Component Testing Contract

**Version**: 1.0.0  
**Date**: October 30, 2025  
**Purpose**: Define testing requirements for responsive UI components

## Test Coverage Requirements

### Unit Testing

Each UI component MUST have tests covering:

1. **Rendering**: Component renders without crashing
2. **Props**: All props are handled correctly
3. **User Interactions**: Click, keyboard, focus events
4. **Responsive Behavior**: Layout changes at breakpoints
5. **Accessibility**: ARIA attributes and keyboard navigation

### Integration Testing  

Component combinations MUST be tested for:

1. **Data Flow**: Props passed correctly between components
2. **Event Handling**: User actions trigger expected behaviors
3. **Layout Integration**: Components work together visually
4. **Error States**: Graceful handling of missing/invalid data

### End-to-End Testing

Complete user flows MUST be tested for:

1. **Responsive Flows**: Full scenarios on different screen sizes
2. **Accessibility Flows**: Complete tasks using keyboard only
3. **Performance Flows**: Page load and interaction timing
4. **Cross-Browser**: Consistent behavior across target browsers

## Test File Structure

```text
frontend/src/test/
├── components/
│   ├── ApartmentForm.test.tsx
│   ├── ApartmentList.test.tsx
│   ├── TrimesterForm.test.tsx
│   ├── TrimesterList.test.tsx
│   ├── MeterReadingEntry.test.tsx
│   └── common.test.tsx
├── responsive/
│   ├── responsive-behavior.test.tsx
│   ├── breakpoint-testing.test.tsx
│   └── layout-integration.test.tsx
├── accessibility/
│   ├── keyboard-navigation.test.tsx
│   ├── screen-reader.test.tsx
│   └── aria-compliance.test.tsx
└── performance/
    ├── loading-states.test.tsx
    ├── animation-performance.test.tsx
    └── render-performance.test.tsx

tests/e2e/
├── responsive-flows.spec.ts
├── accessibility-flows.spec.ts
└── cross-browser.spec.ts
```

## Test Implementation Contracts

### Responsive Testing Contract

```typescript
describe('Responsive Behavior', () => {
  const breakpoints = [
    { name: 'mobile', width: 320 },
    { name: 'tablet', width: 768 },
    { name: 'desktop', width: 1024 },
    { name: 'large', width: 1440 }
  ];

  breakpoints.forEach(({ name, width }) => {
    describe(`${name} (${width}px)`, () => {
      beforeEach(() => {
        // Set viewport width
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: width,
        });
        window.dispatchEvent(new Event('resize'));
      });

      it('should render correctly', () => {
        // Component rendering test
      });

      it('should have appropriate touch targets', () => {
        const buttons = screen.getAllByRole('button');
        buttons.forEach(button => {
          const styles = window.getComputedStyle(button);
          const minHeight = parseInt(styles.minHeight);
          const minWidth = parseInt(styles.minWidth);
          
          if (width < 768) {
            expect(minHeight).toBeGreaterThanOrEqual(44);
            expect(minWidth).toBeGreaterThanOrEqual(44);
          } else if (width < 1024) {
            expect(minHeight).toBeGreaterThanOrEqual(40);
            expect(minWidth).toBeGreaterThanOrEqual(40);
          } else {
            expect(minHeight).toBeGreaterThanOrEqual(32);
            expect(minWidth).toBeGreaterThanOrEqual(32);
          }
        });
      });

      it('should not have horizontal scrollbar', () => {
        const element = screen.getByTestId('component');
        expect(element.scrollWidth).toBeLessThanOrEqual(width);
      });
    });
  });
});
```

### Accessibility Testing Contract

```typescript
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

describe('Accessibility', () => {
  it('should have no axe violations', async () => {
    const { container } = render(<Component />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should support keyboard navigation', () => {
    render(<Component />);
    
    // Test tab order
    const focusableElements = screen.getAllByRole(/button|textbox|combobox/);
    focusableElements.forEach((element, index) => {
      if (index === 0) {
        element.focus();
      } else {
        userEvent.keyboard('{Tab}');
      }
      expect(element).toHaveFocus();
    });
  });

  it('should have proper ARIA labels', () => {
    render(<Component />);
    
    // Check required ARIA attributes
    screen.getAllByRole('button').forEach(button => {
      expect(button).toHaveAttribute('aria-label');
    });
    
    screen.getAllByRole('textbox').forEach(input => {
      expect(input).toHaveAttribute('aria-required');
      expect(input).toHaveAttribute('aria-invalid');
    });
  });

  it('should announce loading states', () => {
    const { rerender } = render(<Component loading={false} />);
    
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    
    rerender(<Component loading={true} />);
    
    const loadingIndicator = screen.getByRole('status');
    expect(loadingIndicator).toHaveAttribute('aria-live', 'polite');
    expect(loadingIndicator).toHaveTextContent(/loading/i);
  });
});
```

### Performance Testing Contract

```typescript
describe('Performance', () => {
  it('should render within performance budget', () => {
    const startTime = performance.now();
    
    render(<Component />);
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Should render in under 16ms (60fps budget)
    expect(renderTime).toBeLessThan(16);
  });

  it('should handle large datasets efficiently', () => {
    const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
      id: i,
      name: `Item ${i}`,
      value: Math.random() * 100
    }));

    const startTime = performance.now();
    
    render(<Component data={largeDataset} />);
    
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Should handle large datasets within reasonable time
    expect(renderTime).toBeLessThan(100);
  });

  it('should optimize re-renders', () => {
    let renderCount = 0;
    
    const TestComponent = () => {
      renderCount++;
      return <Component />;
    };

    const { rerender } = render(<TestComponent />);
    
    // Trigger re-render with same props
    rerender(<TestComponent />);
    
    // Should not re-render unnecessarily
    expect(renderCount).toBe(1);
  });
});
```

### Visual Regression Testing Contract

```typescript
describe('Visual Regression', () => {
  it('should match visual snapshot', () => {
    const { container } = render(<Component />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot at all breakpoints', () => {
    const breakpoints = [320, 768, 1024, 1440];
    
    breakpoints.forEach(width => {
      Object.defineProperty(window, 'innerWidth', {
        value: width,
        writable: true
      });
      
      const { container } = render(<Component />);
      expect(container.firstChild).toMatchSnapshot(`component-${width}px`);
    });
  });

  it('should match dark mode snapshot', () => {
    // Mock prefers-color-scheme: dark
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation(query => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
      })),
    });

    const { container } = render(<Component />);
    expect(container.firstChild).toMatchSnapshot('component-dark-mode');
  });
});
```

## Test Execution Requirements

### Continuous Integration

All tests MUST pass in CI with these requirements:

1. **Test Coverage**: Minimum 85% line coverage, 75% branch coverage
2. **Performance Budget**: No test should take >5 seconds to run
3. **Accessibility**: Zero axe violations allowed
4. **Visual Regression**: No unintended visual changes

### Local Development

Developers MUST run these test commands:

```bash
# Unit and integration tests
npm run test

# Coverage report
npm run test:coverage

# Accessibility tests specifically
npm run test:a11y

# Performance tests
npm run test:performance

# Visual regression tests  
npm run test:visual

# E2E tests
npm run test:e2e
```

### Test Environment Setup

Tests MUST run with this configuration:

```javascript
// vitest.config.ts
export default {
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      lines: 85,
      branches: 75,
      functions: 80,
      statements: 85
    },
    globals: true
  }
};

// src/test/setup.ts
import '@testing-library/jest-dom';
import 'jest-axe/extend-expect';

// Mock ResizeObserver
global.ResizeObserver = jest.fn(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));
```

## Quality Gates

### Pre-Commit Hooks

```bash
# Run before each commit
npm run lint
npm run type-check
npm run test:unit
npm run test:a11y
```

### Pre-Push Hooks

```bash
# Run before pushing to remote
npm run test:coverage
npm run test:visual
npm run test:performance
```

### Pull Request Requirements

PRs MUST include:

1. **Test Coverage**: New code >90% covered
2. **Accessibility Report**: axe violations addressed
3. **Performance Impact**: Bundle size and runtime metrics
4. **Visual Changes**: Screenshots for UI changes
5. **Browser Testing**: Tested in target browsers

## Failure Handling

### Test Failures

1. **Unit/Integration**: Fix immediately, no merge allowed
2. **Accessibility**: Create ticket, fix within 1 sprint
3. **Performance**: Investigate regression, optimize if needed
4. **Visual**: Review with design team, update snapshots if approved

### Flaky Tests

1. **Quarantine**: Mark as skipped if failing >10% of runs
2. **Investigation**: Root cause analysis required
3. **Fix Timeline**: Must be resolved within 2 sprints
4. **Documentation**: Record known issues and workarounds