# Data Model: Modern Responsive UI

**Feature**: Modern Responsive UI  
**Date**: October 30, 2025  
**Status**: Phase 1 Design

## Overview

This feature focuses on UI/UX improvements without changes to the underlying data models. The existing data entities (Apartment, TrimesterRecord, MeterReading) remain unchanged. Instead, this document defines the design system entities and responsive behavior models that will govern the UI implementation.

## Design System Entities

### Theme Configuration

**Purpose**: Centralized theme and design token management
**Location**: `frontend/src/styles/theme.css`

```typescript
interface ThemeConfig {
  colors: {
    primary: ColorPalette;
    secondary: ColorPalette;
    success: ColorPalette;
    warning: ColorPalette;
    error: ColorPalette;
    neutral: ColorPalette;
  };
  spacing: SpacingScale;
  typography: TypographyScale;
  breakpoints: BreakpointMap;
  shadows: ShadowScale;
  borderRadius: BorderRadiusScale;
}

interface ColorPalette {
  50: string;   // Lightest
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;  // Base color
  600: string;
  700: string;
  800: string;
  900: string;  // Darkest
}
```

**Validation Rules**:
- All colors must meet WCAG 2.1 AA contrast ratios
- Color palettes must have both light and dark mode variants
- Spacing scale must follow consistent mathematical progression

### Responsive Breakpoint Configuration

**Purpose**: Define responsive behavior and breakpoint management
**Location**: `frontend/src/styles/responsive.css`

```typescript
interface BreakpointMap {
  mobile: {
    min: 320;
    max: 767;
    columns: 1;
    touchTarget: 44; // px minimum
  };
  tablet: {
    min: 768;
    max: 1023;
    columns: 2;
    touchTarget: 40;
  };
  desktop: {
    min: 1024;
    max: 1439;
    columns: 3;
    touchTarget: 32;
  };
  desktopLarge: {
    min: 1440;
    max: null;
    columns: 4;
    touchTarget: 32;
  };
}
```

**State Transitions**:
- Layout automatically adapts based on viewport width
- Touch targets resize based on device capabilities
- Content reflows according to column constraints

### Component Responsive Behavior

**Purpose**: Define how UI components adapt across breakpoints

```typescript
interface ResponsiveComponent {
  component: string;
  behaviors: {
    mobile: ComponentBehavior;
    tablet: ComponentBehavior;
    desktop: ComponentBehavior;
  };
}

interface ComponentBehavior {
  layout: 'stack' | 'grid' | 'flex';
  columns?: number;
  spacing: SpacingToken;
  fontSize: TypographyToken;
  interactions: InteractionPattern[];
}
```

**Key Components**:

1. **TrimesterList**
   - Mobile: Single column cards with summary data
   - Tablet: Two-column grid with expanded details
   - Desktop: Table with full data columns

2. **ApartmentForm**
   - Mobile: Single column, large touch targets
   - Tablet: Two-column layout for efficiency
   - Desktop: Optimized form width with side labels

3. **MeterReadingEntry**
   - Mobile: Vertical stack, one input per row
   - Tablet: Grid layout, multiple inputs per row
   - Desktop: Horizontal form with inline validation

## Accessibility Models

### Focus Management

**Purpose**: Ensure keyboard navigation and screen reader compatibility

```typescript
interface FocusManagement {
  trapFocus: boolean;
  initialFocus: string; // CSS selector
  returnFocus: string;  // CSS selector
  skipLinks: SkipLink[];
}

interface SkipLink {
  text: string;
  target: string;
  visible: 'always' | 'focus-only' | 'screen-reader-only';
}
```

### ARIA Enhancement

**Purpose**: Semantic meaning for assistive technologies

```typescript
interface ARIAEnhancement {
  role: string;
  label?: string;
  describedBy?: string;
  expanded?: boolean;
  live?: 'polite' | 'assertive' | 'off';
}
```

## Performance Models

### Loading States

**Purpose**: Manage perceived performance during data loading

```typescript
interface LoadingState {
  type: 'skeleton' | 'spinner' | 'progressive';
  duration: number; // ms
  animation: 'pulse' | 'shimmer' | 'fade';
}
```

### Animation Performance

**Purpose**: Ensure smooth 60fps animations

```typescript
interface AnimationConfig {
  property: string;
  duration: number; // ms
  easing: string;
  willChange: string[];
  useTransform: boolean; // Prefer transform over layout properties
}
```

## Validation Rules

### Design Token Validation

1. **Color Contrast**: All text/background combinations must meet WCAG 2.1 AA (4.5:1 normal, 3:1 large text)
2. **Touch Targets**: Minimum 44px on mobile, 40px on tablet, 32px on desktop
3. **Spacing Consistency**: All spacing values must use predefined scale (4, 8, 16, 24, 32, 48, 64px)
4. **Typography Scale**: Font sizes must follow modular scale (1.125 ratio)

### Responsive Validation

1. **Breakpoint Coverage**: All components must define behavior for all 4 breakpoints
2. **Content Overflow**: No horizontal scrolling on any breakpoint ≥320px
3. **Layout Integrity**: Content must remain readable and functional at all sizes
4. **Performance Budget**: Layout shifts must be <0.1 CLS, paint time <16ms

### Accessibility Validation

1. **Keyboard Navigation**: All interactive elements must be keyboard accessible
2. **Screen Reader Support**: All content must be readable by screen readers
3. **Focus Indicators**: All focusable elements must have visible focus states
4. **Semantic Structure**: HTML must use appropriate semantic elements

## Relationships

- **Theme Configuration** → defines tokens used by all components
- **Responsive Configuration** → determines component layout behavior
- **Component Behavior** → implements responsive and accessible patterns
- **Loading States** → enhance perceived performance across all components
- **Validation Rules** → ensure quality gates are met

## Implementation Notes

- Design tokens stored as CSS Custom Properties for runtime theming
- Responsive behavior implemented via CSS media queries and container queries where supported
- Accessibility enhancements added progressively without breaking existing functionality
- Performance monitoring integrated into CI/CD pipeline to prevent regression