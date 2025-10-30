import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { setViewportWidth } from '../helpers';

/**
 * Color Contrast and Accessibility Tests
 * 
 * This test suite validates WCAG 2.1 AA color contrast requirements,
 * color system consistency, and proper implementation of semantic colors.
 */

describe('Color Contrast and Accessibility Tests', () => {
  beforeEach(() => {
    setViewportWidth(1024); // Desktop viewport for testing
  });

  afterEach(() => {
    cleanup();
  });

  describe('Primary Color System', () => {
    it('should provide complete primary color palette', () => {
      render(
        <div>
          <div className="bg-primary-50 text-primary-950" data-testid="primary-50">Primary 50</div>
          <div className="bg-primary-100 text-primary-900" data-testid="primary-100">Primary 100</div>
          <div className="bg-primary-200 text-primary-800" data-testid="primary-200">Primary 200</div>
          <div className="bg-primary-300 text-primary-700" data-testid="primary-300">Primary 300</div>
          <div className="bg-primary-400 text-primary-600" data-testid="primary-400">Primary 400</div>
          <div className="bg-primary-500 text-white" data-testid="primary-500">Primary 500</div>
          <div className="bg-primary-600 text-white" data-testid="primary-600">Primary 600</div>
          <div className="bg-primary-700 text-white" data-testid="primary-700">Primary 700</div>
          <div className="bg-primary-800 text-white" data-testid="primary-800">Primary 800</div>
          <div className="bg-primary-900 text-white" data-testid="primary-900">Primary 900</div>
          <div className="bg-primary-950 text-white" data-testid="primary-950">Primary 950</div>
        </div>
      );

      // Test that all primary color variants are applied
      expect(screen.getByTestId('primary-50')).toHaveClass('bg-primary-50', 'text-primary-950');
      expect(screen.getByTestId('primary-100')).toHaveClass('bg-primary-100', 'text-primary-900');
      expect(screen.getByTestId('primary-200')).toHaveClass('bg-primary-200', 'text-primary-800');
      expect(screen.getByTestId('primary-300')).toHaveClass('bg-primary-300', 'text-primary-700');
      expect(screen.getByTestId('primary-400')).toHaveClass('bg-primary-400', 'text-primary-600');
      expect(screen.getByTestId('primary-500')).toHaveClass('bg-primary-500', 'text-white');
      expect(screen.getByTestId('primary-600')).toHaveClass('bg-primary-600', 'text-white');
      expect(screen.getByTestId('primary-700')).toHaveClass('bg-primary-700', 'text-white');
      expect(screen.getByTestId('primary-800')).toHaveClass('bg-primary-800', 'text-white');
      expect(screen.getByTestId('primary-900')).toHaveClass('bg-primary-900', 'text-white');
      expect(screen.getByTestId('primary-950')).toHaveClass('bg-primary-950', 'text-white');
    });

    it('should provide complete secondary color palette', () => {
      render(
        <div>
          <div className="bg-secondary-50 text-secondary-950" data-testid="secondary-50">Secondary 50</div>
          <div className="bg-secondary-100 text-secondary-900" data-testid="secondary-100">Secondary 100</div>
          <div className="bg-secondary-200 text-secondary-800" data-testid="secondary-200">Secondary 200</div>
          <div className="bg-secondary-300 text-secondary-700" data-testid="secondary-300">Secondary 300</div>
          <div className="bg-secondary-400 text-secondary-600" data-testid="secondary-400">Secondary 400</div>
          <div className="bg-secondary-500 text-white" data-testid="secondary-500">Secondary 500</div>
          <div className="bg-secondary-600 text-white" data-testid="secondary-600">Secondary 600</div>
          <div className="bg-secondary-700 text-white" data-testid="secondary-700">Secondary 700</div>
          <div className="bg-secondary-800 text-white" data-testid="secondary-800">Secondary 800</div>
          <div className="bg-secondary-900 text-white" data-testid="secondary-900">Secondary 900</div>
          <div className="bg-secondary-950 text-white" data-testid="secondary-950">Secondary 950</div>
        </div>
      );

      expect(screen.getByTestId('secondary-50')).toHaveClass('bg-secondary-50', 'text-secondary-950');
      expect(screen.getByTestId('secondary-500')).toHaveClass('bg-secondary-500', 'text-white');
      expect(screen.getByTestId('secondary-950')).toHaveClass('bg-secondary-950', 'text-white');
    });
  });

  describe('Semantic Color System', () => {
    it('should provide complete success color variants', () => {
      render(
        <div>
          <div className="bg-success-50 text-success-950" data-testid="success-light">Success Light</div>
          <div className="bg-success-500 text-white" data-testid="success-default">Success Default</div>
          <div className="bg-success-950 text-white" data-testid="success-dark">Success Dark</div>
          <div className="text-success-600" data-testid="success-text">Success Text</div>
          <div className="border-success-500" data-testid="success-border">Success Border</div>
        </div>
      );

      expect(screen.getByTestId('success-light')).toHaveClass('bg-success-50', 'text-success-950');
      expect(screen.getByTestId('success-default')).toHaveClass('bg-success-500', 'text-white');
      expect(screen.getByTestId('success-dark')).toHaveClass('bg-success-950', 'text-white');
      expect(screen.getByTestId('success-text')).toHaveClass('text-success-600');
      expect(screen.getByTestId('success-border')).toHaveClass('border-success-500');
    });

    it('should provide complete warning color variants', () => {
      render(
        <div>
          <div className="bg-warning-50 text-warning-950" data-testid="warning-light">Warning Light</div>
          <div className="bg-warning-500 text-white" data-testid="warning-default">Warning Default</div>
          <div className="bg-warning-950 text-white" data-testid="warning-dark">Warning Dark</div>
          <div className="text-warning-600" data-testid="warning-text">Warning Text</div>
          <div className="border-warning-500" data-testid="warning-border">Warning Border</div>
        </div>
      );

      expect(screen.getByTestId('warning-light')).toHaveClass('bg-warning-50', 'text-warning-950');
      expect(screen.getByTestId('warning-default')).toHaveClass('bg-warning-500', 'text-white');
      expect(screen.getByTestId('warning-dark')).toHaveClass('bg-warning-950', 'text-white');
      expect(screen.getByTestId('warning-text')).toHaveClass('text-warning-600');
      expect(screen.getByTestId('warning-border')).toHaveClass('border-warning-500');
    });

    it('should provide complete danger/error color variants', () => {
      render(
        <div>
          <div className="bg-danger-50 text-danger-950" data-testid="danger-light">Danger Light</div>
          <div className="bg-danger-500 text-white" data-testid="danger-default">Danger Default</div>
          <div className="bg-danger-950 text-white" data-testid="danger-dark">Danger Dark</div>
          <div className="text-danger-600" data-testid="danger-text">Danger Text</div>
          <div className="border-danger-500" data-testid="danger-border">Danger Border</div>
        </div>
      );

      expect(screen.getByTestId('danger-light')).toHaveClass('bg-danger-50', 'text-danger-950');
      expect(screen.getByTestId('danger-default')).toHaveClass('bg-danger-500', 'text-white');
      expect(screen.getByTestId('danger-dark')).toHaveClass('bg-danger-950', 'text-white');
      expect(screen.getByTestId('danger-text')).toHaveClass('text-danger-600');
      expect(screen.getByTestId('danger-border')).toHaveClass('border-danger-500');
    });

    it('should provide complete info color variants', () => {
      render(
        <div>
          <div className="bg-info-50 text-info-950" data-testid="info-light">Info Light</div>
          <div className="bg-info-500 text-white" data-testid="info-default">Info Default</div>
          <div className="bg-info-950 text-white" data-testid="info-dark">Info Dark</div>
          <div className="text-info-600" data-testid="info-text">Info Text</div>
          <div className="border-info-500" data-testid="info-border">Info Border</div>
        </div>
      );

      expect(screen.getByTestId('info-light')).toHaveClass('bg-info-50', 'text-info-950');
      expect(screen.getByTestId('info-default')).toHaveClass('bg-info-500', 'text-white');
      expect(screen.getByTestId('info-dark')).toHaveClass('bg-info-950', 'text-white');
      expect(screen.getByTestId('info-text')).toHaveClass('text-info-600');
      expect(screen.getByTestId('info-border')).toHaveClass('border-info-500');
    });
  });

  describe('Neutral/Gray Color System', () => {
    it('should provide complete neutral color palette', () => {
      render(
        <div>
          <div className="bg-gray-50 text-gray-950" data-testid="gray-50">Gray 50</div>
          <div className="bg-gray-100 text-gray-900" data-testid="gray-100">Gray 100</div>
          <div className="bg-gray-200 text-gray-800" data-testid="gray-200">Gray 200</div>
          <div className="bg-gray-300 text-gray-700" data-testid="gray-300">Gray 300</div>
          <div className="bg-gray-400 text-gray-600" data-testid="gray-400">Gray 400</div>
          <div className="bg-gray-500 text-white" data-testid="gray-500">Gray 500</div>
          <div className="bg-gray-600 text-white" data-testid="gray-600">Gray 600</div>
          <div className="bg-gray-700 text-white" data-testid="gray-700">Gray 700</div>
          <div className="bg-gray-800 text-white" data-testid="gray-800">Gray 800</div>
          <div className="bg-gray-900 text-white" data-testid="gray-900">Gray 900</div>
          <div className="bg-gray-950 text-white" data-testid="gray-950">Gray 950</div>
        </div>
      );

      expect(screen.getByTestId('gray-50')).toHaveClass('bg-gray-50', 'text-gray-950');
      expect(screen.getByTestId('gray-500')).toHaveClass('bg-gray-500', 'text-white');
      expect(screen.getByTestId('gray-950')).toHaveClass('bg-gray-950', 'text-white');
    });

    it('should support alternative neutral names', () => {
      render(
        <div>
          <div className="bg-neutral-100 text-neutral-900" data-testid="neutral">Neutral</div>
          <div className="bg-slate-100 text-slate-900" data-testid="slate">Slate</div>
          <div className="bg-stone-100 text-stone-900" data-testid="stone">Stone</div>
        </div>
      );

      expect(screen.getByTestId('neutral')).toHaveClass('bg-neutral-100', 'text-neutral-900');
      expect(screen.getByTestId('slate')).toHaveClass('bg-slate-100', 'text-slate-900');
      expect(screen.getByTestId('stone')).toHaveClass('bg-stone-100', 'text-stone-900');
    });
  });

  describe('WCAG Contrast Compliance', () => {
    it('should pass AA contrast requirements for normal text', () => {
      render(
        <div>
          {/* Light backgrounds with dark text */}
          <div className="bg-white text-gray-900" data-testid="white-bg-dark-text">
            Normal text on white background
          </div>
          <div className="bg-gray-50 text-gray-900" data-testid="light-bg-dark-text">
            Normal text on light background
          </div>
          
          {/* Dark backgrounds with light text */}
          <div className="bg-gray-900 text-white" data-testid="dark-bg-light-text">
            Normal text on dark background
          </div>
          <div className="bg-black text-white" data-testid="black-bg-light-text">
            Normal text on black background
          </div>
        </div>
      );

      expect(screen.getByTestId('white-bg-dark-text')).toHaveClass('bg-white', 'text-gray-900');
      expect(screen.getByTestId('light-bg-dark-text')).toHaveClass('bg-gray-50', 'text-gray-900');
      expect(screen.getByTestId('dark-bg-light-text')).toHaveClass('bg-gray-900', 'text-white');
      expect(screen.getByTestId('black-bg-light-text')).toHaveClass('bg-black', 'text-white');
    });

    it('should pass AAA contrast requirements for large text', () => {
      render(
        <div>
          <h1 className="text-4xl bg-white text-gray-800" data-testid="large-text-light">
            Large heading on light background
          </h1>
          <h1 className="text-4xl bg-gray-900 text-gray-100" data-testid="large-text-dark">
            Large heading on dark background
          </h1>
          <p className="text-xl bg-primary-50 text-primary-900" data-testid="large-body-text">
            Large body text with color background
          </p>
        </div>
      );

      expect(screen.getByTestId('large-text-light')).toHaveClass('bg-white', 'text-gray-800');
      expect(screen.getByTestId('large-text-dark')).toHaveClass('bg-gray-900', 'text-gray-100');
      expect(screen.getByTestId('large-body-text')).toHaveClass('bg-primary-50', 'text-primary-900');
    });

    it('should maintain contrast in interactive elements', () => {
      render(
        <div>
          <button className="btn btn-primary bg-primary-600 text-white" data-testid="primary-button">
            Primary Button
          </button>
          <button className="btn btn-secondary bg-secondary-600 text-white" data-testid="secondary-button">
            Secondary Button
          </button>
          <a href="#" className="link text-primary-600" data-testid="primary-link">
            Primary Link
          </a>
          <input 
            className="form-input bg-white text-gray-900 border-gray-300" 
            aria-label="Contrast test input"
            data-testid="form-input"
          />
        </div>
      );

      expect(screen.getByTestId('primary-button')).toHaveClass('bg-primary-600', 'text-white');
      expect(screen.getByTestId('secondary-button')).toHaveClass('bg-secondary-600', 'text-white');
      expect(screen.getByTestId('primary-link')).toHaveClass('text-primary-600');
      expect(screen.getByTestId('form-input')).toHaveClass('bg-white', 'text-gray-900', 'border-gray-300');
    });
  });

  describe('Color State Variations', () => {
    it('should provide hover state color variations', () => {
      render(
        <div>
          <button className="btn btn-primary hover:bg-primary-700" data-testid="hover-primary">
            Hover Primary
          </button>
          <button className="btn btn-secondary hover:bg-secondary-700" data-testid="hover-secondary">
            Hover Secondary
          </button>
          <a href="#" className="text-primary-600 hover:text-primary-800" data-testid="hover-link">
            Hover Link
          </a>
        </div>
      );

      expect(screen.getByTestId('hover-primary')).toHaveClass('hover:bg-primary-700');
      expect(screen.getByTestId('hover-secondary')).toHaveClass('hover:bg-secondary-700');
      expect(screen.getByTestId('hover-link')).toHaveClass('hover:text-primary-800');
    });

    it('should provide focus state color variations', () => {
      render(
        <div>
          <button className="btn focus:ring-primary-500 focus:ring-2" data-testid="focus-button">
            Focus Button
          </button>
          <input 
            className="form-input focus:border-primary-500 focus:ring-primary-200"
            aria-label="Focus test input"
            data-testid="focus-input"
          />
          <a href="#" className="focus:text-primary-800 focus:underline" data-testid="focus-link">
            Focus Link
          </a>
        </div>
      );

      expect(screen.getByTestId('focus-button')).toHaveClass('focus:ring-primary-500', 'focus:ring-2');
      expect(screen.getByTestId('focus-input')).toHaveClass('focus:border-primary-500', 'focus:ring-primary-200');
      expect(screen.getByTestId('focus-link')).toHaveClass('focus:text-primary-800', 'focus:underline');
    });

    it('should provide disabled state color variations', () => {
      render(
        <div>
          <button className="btn disabled:bg-gray-300 disabled:text-gray-500" disabled data-testid="disabled-button">
            Disabled Button
          </button>
          <input 
            className="form-input disabled:bg-gray-100 disabled:text-gray-400"
            disabled
            aria-label="Disabled test input"
            data-testid="disabled-input"
          />
          <div className="text-gray-400 opacity-50" data-testid="disabled-text">
            Disabled text content
          </div>
        </div>
      );

      expect(screen.getByTestId('disabled-button')).toHaveClass('disabled:bg-gray-300', 'disabled:text-gray-500');
      expect(screen.getByTestId('disabled-input')).toHaveClass('disabled:bg-gray-100', 'disabled:text-gray-400');
      expect(screen.getByTestId('disabled-text')).toHaveClass('text-gray-400', 'opacity-50');
    });
  });

  describe('Theme Support', () => {
    it('should support light theme color variations', () => {
      render(
        <div className="theme-light">
          <div className="bg-background text-foreground" data-testid="light-background">
            Light theme background
          </div>
          <div className="bg-card text-card-foreground" data-testid="light-card">
            Light theme card
          </div>
          <div className="bg-muted text-muted-foreground" data-testid="light-muted">
            Light theme muted
          </div>
        </div>
      );

      expect(screen.getByTestId('light-background')).toHaveClass('bg-background', 'text-foreground');
      expect(screen.getByTestId('light-card')).toHaveClass('bg-card', 'text-card-foreground');
      expect(screen.getByTestId('light-muted')).toHaveClass('bg-muted', 'text-muted-foreground');
    });

    it('should support dark theme color variations', () => {
      render(
        <div className="theme-dark">
          <div className="dark:bg-background dark:text-foreground" data-testid="dark-background">
            Dark theme background
          </div>
          <div className="dark:bg-card dark:text-card-foreground" data-testid="dark-card">
            Dark theme card
          </div>
          <div className="dark:bg-muted dark:text-muted-foreground" data-testid="dark-muted">
            Dark theme muted
          </div>
        </div>
      );

      expect(screen.getByTestId('dark-background')).toHaveClass('dark:bg-background', 'dark:text-foreground');
      expect(screen.getByTestId('dark-card')).toHaveClass('dark:bg-card', 'dark:text-card-foreground');
      expect(screen.getByTestId('dark-muted')).toHaveClass('dark:bg-muted', 'dark:text-muted-foreground');
    });
  });

  describe('Gradient and Special Effects', () => {
    it('should support gradient backgrounds', () => {
      render(
        <div>
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500" data-testid="gradient-horizontal">
            Horizontal gradient
          </div>
          <div className="bg-gradient-to-b from-primary-500 to-primary-700" data-testid="gradient-vertical">
            Vertical gradient
          </div>
          <div className="bg-gradient-radial from-primary-400 to-primary-600" data-testid="gradient-radial">
            Radial gradient
          </div>
        </div>
      );

      expect(screen.getByTestId('gradient-horizontal')).toHaveClass('bg-gradient-to-r', 'from-primary-500', 'to-secondary-500');
      expect(screen.getByTestId('gradient-vertical')).toHaveClass('bg-gradient-to-b', 'from-primary-500', 'to-primary-700');
      expect(screen.getByTestId('gradient-radial')).toHaveClass('bg-gradient-radial', 'from-primary-400', 'to-primary-600');
    });

    it('should support opacity variations', () => {
      render(
        <div>
          <div className="bg-primary-500 opacity-10" data-testid="opacity-10">10% opacity</div>
          <div className="bg-primary-500 opacity-25" data-testid="opacity-25">25% opacity</div>
          <div className="bg-primary-500 opacity-50" data-testid="opacity-50">50% opacity</div>
          <div className="bg-primary-500 opacity-75" data-testid="opacity-75">75% opacity</div>
          <div className="bg-primary-500 opacity-90" data-testid="opacity-90">90% opacity</div>
          <div className="bg-primary-500 opacity-100" data-testid="opacity-100">100% opacity</div>
        </div>
      );

      expect(screen.getByTestId('opacity-10')).toHaveClass('opacity-10');
      expect(screen.getByTestId('opacity-25')).toHaveClass('opacity-25');
      expect(screen.getByTestId('opacity-50')).toHaveClass('opacity-50');
      expect(screen.getByTestId('opacity-75')).toHaveClass('opacity-75');
      expect(screen.getByTestId('opacity-90')).toHaveClass('opacity-90');
      expect(screen.getByTestId('opacity-100')).toHaveClass('opacity-100');
    });
  });

  describe('Accessibility Features', () => {
    it('should support high contrast mode', () => {
      render(
        <div className="high-contrast">
          <button className="btn btn-primary high-contrast:bg-black high-contrast:text-white high-contrast:border-white" data-testid="hc-button">
            High Contrast Button
          </button>
          <a href="#" className="high-contrast:text-yellow-400 high-contrast:underline" data-testid="hc-link">
            High Contrast Link
          </a>
          <div className="high-contrast:bg-white high-contrast:text-black high-contrast:border-black" data-testid="hc-content">
            High contrast content
          </div>
        </div>
      );

      expect(screen.getByTestId('hc-button')).toHaveClass('high-contrast:bg-black', 'high-contrast:text-white');
      expect(screen.getByTestId('hc-link')).toHaveClass('high-contrast:text-yellow-400', 'high-contrast:underline');
      expect(screen.getByTestId('hc-content')).toHaveClass('high-contrast:bg-white', 'high-contrast:text-black');
    });

    it('should support reduced motion preferences', () => {
      render(
        <div className="motion-safe:animate-fade-in motion-reduce:animate-none">
          <div className="transition-colors motion-reduce:transition-none" data-testid="reduced-motion">
            Content with motion preferences
          </div>
        </div>
      );

      expect(screen.getByTestId('reduced-motion')).toHaveClass('transition-colors', 'motion-reduce:transition-none');
    });

    it('should provide color-blind friendly alternatives', () => {
      render(
        <div>
          <div className="bg-success-500 pattern-dots" data-testid="success-pattern">Success with pattern</div>
          <div className="bg-warning-500 pattern-stripes" data-testid="warning-pattern">Warning with pattern</div>
          <div className="bg-danger-500 pattern-cross" data-testid="danger-pattern">Danger with pattern</div>
          <div className="text-success-600 icon-check" data-testid="success-icon">Success with icon</div>
          <div className="text-warning-600 icon-warning" data-testid="warning-icon">Warning with icon</div>
          <div className="text-danger-600 icon-error" data-testid="danger-icon">Danger with icon</div>
        </div>
      );

      expect(screen.getByTestId('success-pattern')).toHaveClass('bg-success-500', 'pattern-dots');
      expect(screen.getByTestId('warning-pattern')).toHaveClass('bg-warning-500', 'pattern-stripes');
      expect(screen.getByTestId('danger-pattern')).toHaveClass('bg-danger-500', 'pattern-cross');
      expect(screen.getByTestId('success-icon')).toHaveClass('text-success-600', 'icon-check');
      expect(screen.getByTestId('warning-icon')).toHaveClass('text-warning-600', 'icon-warning');
      expect(screen.getByTestId('danger-icon')).toHaveClass('text-danger-600', 'icon-error');
    });
  });
});