# Design System Contract

**Version**: 1.0.0  
**Date**: October 30, 2025  
**Purpose**: Define the contract for the modern responsive UI design system

## CSS Custom Properties Contract

### Color System

All components MUST use these CSS custom properties for colors:

```css
/* Primary Colors */
--color-primary-50: #eff6ff;
--color-primary-100: #dbeafe;
--color-primary-200: #bfdbfe;
--color-primary-300: #93c5fd;
--color-primary-400: #60a5fa;
--color-primary-500: #3b82f6;  /* Base primary */
--color-primary-600: #2563eb;
--color-primary-700: #1d4ed8;
--color-primary-800: #1e40af;
--color-primary-900: #1e3a8a;

/* Semantic Colors */
--color-success: #10b981;
--color-warning: #f59e0b;
--color-error: #ef4444;
--color-info: #3b82f6;

/* Neutral Colors */
--color-gray-50: #f9fafb;
--color-gray-100: #f3f4f6;
--color-gray-200: #e5e7eb;
--color-gray-300: #d1d5db;
--color-gray-400: #9ca3af;
--color-gray-500: #6b7280;
--color-gray-600: #4b5563;
--color-gray-700: #374151;
--color-gray-800: #1f2937;
--color-gray-900: #111827;

/* Contextual Colors */
--color-background: var(--color-gray-50);
--color-surface: #ffffff;
--color-text-primary: var(--color-gray-900);
--color-text-secondary: var(--color-gray-600);
--color-border: var(--color-gray-200);
```

### Dark Mode Override

Components MUST respect dark mode preferences:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-background: var(--color-gray-900);
    --color-surface: var(--color-gray-800);
    --color-text-primary: var(--color-gray-50);
    --color-text-secondary: var(--color-gray-300);
    --color-border: var(--color-gray-700);
  }
}
```

### Spacing System

All spacing MUST use these values:

```css
--spacing-1: 0.25rem;  /* 4px */
--spacing-2: 0.5rem;   /* 8px */
--spacing-3: 0.75rem;  /* 12px */
--spacing-4: 1rem;     /* 16px */
--spacing-5: 1.25rem;  /* 20px */
--spacing-6: 1.5rem;   /* 24px */
--spacing-8: 2rem;     /* 32px */
--spacing-10: 2.5rem;  /* 40px */
--spacing-12: 3rem;    /* 48px */
--spacing-16: 4rem;    /* 64px */
```

### Typography System

All text MUST use these font size and weight combinations:

```css
--font-size-xs: 0.75rem;   /* 12px */
--font-size-sm: 0.875rem;  /* 14px */
--font-size-base: 1rem;    /* 16px */
--font-size-lg: 1.125rem;  /* 18px */
--font-size-xl: 1.25rem;   /* 20px */
--font-size-2xl: 1.5rem;   /* 24px */
--font-size-3xl: 1.875rem; /* 30px */

--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

--line-height-tight: 1.25;
--line-height-normal: 1.5;
--line-height-loose: 1.75;
```

## Responsive Breakpoint Contract

### Media Query Usage

Components MUST use these exact media queries:

```css
/* Mobile First - Default styles apply to mobile */
@media (min-width: 768px) {
  /* Tablet styles */
}

@media (min-width: 1024px) {
  /* Desktop styles */
}

@media (min-width: 1440px) {
  /* Large desktop styles */
}
```

### Touch Target Requirements

Interactive elements MUST meet minimum touch target sizes:

- **Mobile (< 768px)**: 44px × 44px minimum
- **Tablet (768px - 1023px)**: 40px × 40px minimum  
- **Desktop (≥ 1024px)**: 32px × 32px minimum

```css
.interactive-element {
  min-height: 44px;
  min-width: 44px;
}

@media (min-width: 768px) {
  .interactive-element {
    min-height: 40px;
    min-width: 40px;
  }
}

@media (min-width: 1024px) {
  .interactive-element {
    min-height: 32px;
    min-width: 32px;
  }
}
```

## Component Interface Contract

### Button Component

```css
.btn {
  /* Required base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2) var(--spacing-4);
  border: none;
  border-radius: var(--border-radius);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  
  /* Touch targets */
  min-height: 44px;
  min-width: 44px;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Required variants */
.btn-primary {
  background-color: var(--color-primary-600);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: var(--color-primary-700);
}

.btn-secondary {
  background-color: var(--color-gray-200);
  color: var(--color-text-primary);
}
```

### Card Component

```css
.card {
  background-color: var(--color-surface);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  padding: var(--spacing-6);
  border: 1px solid var(--color-border);
}

.card-header {
  margin-bottom: var(--spacing-4);
  padding-bottom: var(--spacing-3);
  border-bottom: 1px solid var(--color-border);
}

.card-title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin: 0;
}
```

### Form Component

```css
.form-group {
  margin-bottom: var(--spacing-4);
}

.form-label {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-2);
}

.form-input {
  width: 100%;
  padding: var(--spacing-3);
  border: 1px solid var(--color-border);
  border-radius: var(--border-radius);
  font-size: var(--font-size-base);
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  min-height: 44px; /* Touch target */
}

.form-input:focus {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
  border-color: var(--color-primary-500);
}
```

## Accessibility Contract

### ARIA Requirements

All interactive components MUST include appropriate ARIA attributes:

```html
<!-- Buttons -->
<button aria-label="Clear form" aria-describedby="clear-help">
  Clear
</button>

<!-- Form inputs -->
<input 
  type="text" 
  aria-required="true" 
  aria-invalid="false"
  aria-describedby="field-error field-help"
>

<!-- Loading states -->
<div aria-live="polite" aria-busy="true">
  Loading...
</div>
```

### Semantic HTML Requirements

Components MUST use semantic HTML elements:

- Use `<main>`, `<section>`, `<article>`, `<nav>` for page structure
- Use `<h1>` - `<h6>` for proper heading hierarchy
- Use `<button>` for actions, `<a>` for navigation
- Use `<table>` for tabular data with proper headers

### Focus Management

All components MUST provide:

1. **Visible focus indicators** (2px solid outline)
2. **Logical tab order** (positive tabindex only when necessary)
3. **Skip links** for main content areas
4. **Focus trapping** in modal dialogs

## Performance Contract

### Animation Performance

All animations MUST:

- Use `transform` and `opacity` properties only
- Set `will-change` property appropriately
- Remove `will-change` after animation completes
- Target 60fps (16.67ms per frame)

```css
.animated-element {
  will-change: transform;
  transition: transform 0.3s ease-out;
}

.animated-element.animation-complete {
  will-change: auto;
}
```

### Loading Performance

Loading states MUST:

- Show skeleton screens for content loading > 1s
- Use progressive loading for images
- Implement lazy loading for below-fold content

## Testing Contract

### Responsive Testing

All components MUST be tested at:

- 320px width (minimum mobile)
- 768px width (tablet)
- 1024px width (desktop)
- 1440px width (large desktop)

### Accessibility Testing

All components MUST pass:

- axe-core automated testing (zero violations)
- Keyboard navigation testing
- Screen reader testing (NVDA minimum)
- Color contrast validation (WCAG 2.1 AA)

### Performance Testing

All components MUST maintain:

- Lighthouse Performance score ≥ 90
- First Contentful Paint < 2s
- Largest Contentful Paint < 3s
- Cumulative Layout Shift < 0.1

## Compliance

Failure to meet any requirement in this contract will result in:

1. **Build failure** for automated checks
2. **PR rejection** for manual review items
3. **Accessibility audit flag** for WCAG violations
4. **Performance regression alert** for metric degradation

This contract is enforced through automated testing and code review processes.