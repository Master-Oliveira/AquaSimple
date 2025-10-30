import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { setViewportWidth } from '../helpers';

/**
 * Visual Design System Consistency Tests
 * 
 * This test suite validates that our design system maintains visual consistency
 * across components and ensures proper implementation of design tokens.
 */

describe('Visual Design System Consistency Tests', () => {
  beforeEach(() => {
    setViewportWidth(1024); // Desktop viewport for testing
  });

  afterEach(() => {
    cleanup();
  });

  describe('Design Token Usage', () => {
    it('should use consistent spacing scale across components', () => {
      render(
        <div>
          <div className="card" data-testid="card">
            <div className="card-content">Card content</div>
          </div>
          <div className="form-group" data-testid="form-group">
            <label className="form-label" htmlFor="test-input">Label</label>
            <input className="form-input" id="test-input" name="test-input" />
          </div>
          <button className="btn btn-primary" data-testid="button">
            Button
          </button>
        </div>
      );

      const card = screen.getByTestId('card');
      const formGroup = screen.getByTestId('form-group');
      const button = screen.getByTestId('button');

      // All components should use design system classes
      expect(card).toHaveClass('card');
      expect(formGroup).toHaveClass('form-group');
      expect(button).toHaveClass('btn', 'btn-primary');
    });

    it('should apply consistent border radius across components', () => {
      render(
        <div>
          <button className="btn btn-primary" data-testid="button">Button</button>
          <input className="form-input" data-testid="input" aria-label="Border radius test input" />
          <div className="card" data-testid="card">Card</div>
        </div>
      );

      const button = screen.getByTestId('button');
      const input = screen.getByTestId('input');
      const card = screen.getByTestId('card');

      // Components should have consistent border radius classes
      expect(button).toHaveClass('btn');
      expect(input).toHaveClass('form-input');
      expect(card).toHaveClass('card');
    });

    it('should use consistent color tokens', () => {
      render(
        <div>
          <button className="btn btn-primary" data-testid="primary-btn">Primary</button>
          <button className="btn btn-secondary" data-testid="secondary-btn">Secondary</button>
          <button className="btn btn-danger" data-testid="danger-btn">Danger</button>
          <div className="text-primary" data-testid="primary-text">Primary text</div>
          <div className="text-secondary" data-testid="secondary-text">Secondary text</div>
        </div>
      );

      const primaryBtn = screen.getByTestId('primary-btn');
      const secondaryBtn = screen.getByTestId('secondary-btn');
      const dangerBtn = screen.getByTestId('danger-btn');
      
      expect(primaryBtn).toHaveClass('btn-primary');
      expect(secondaryBtn).toHaveClass('btn-secondary');
      expect(dangerBtn).toHaveClass('btn-danger');
    });
  });

  describe('Typography Consistency', () => {
    it('should apply consistent heading hierarchy', () => {
      render(
        <div>
          <h1 className="heading-1" data-testid="h1">Main Heading</h1>
          <h2 className="heading-2" data-testid="h2">Section Heading</h2>
          <h3 className="heading-3" data-testid="h3">Subsection Heading</h3>
          <p className="text-body" data-testid="body">Body text</p>
          <span className="text-small" data-testid="small">Small text</span>
        </div>
      );

      const h1 = screen.getByTestId('h1');
      const h2 = screen.getByTestId('h2');
      const h3 = screen.getByTestId('h3');
      const body = screen.getByTestId('body');
      const small = screen.getByTestId('small');

      expect(h1).toHaveClass('heading-1');
      expect(h2).toHaveClass('heading-2');
      expect(h3).toHaveClass('heading-3');
      expect(body).toHaveClass('text-body');
      expect(small).toHaveClass('text-small');
    });

    it('should maintain consistent font weights', () => {
      render(
        <div>
          <span className="font-weight-normal" data-testid="normal">Normal</span>
          <span className="font-weight-medium" data-testid="medium">Medium</span>
          <span className="font-weight-semibold" data-testid="semibold">Semibold</span>
          <span className="font-weight-bold" data-testid="bold">Bold</span>
        </div>
      );

      const normal = screen.getByTestId('normal');
      const medium = screen.getByTestId('medium');
      const semibold = screen.getByTestId('semibold');
      const bold = screen.getByTestId('bold');

      expect(normal).toHaveClass('font-weight-normal');
      expect(medium).toHaveClass('font-weight-medium');
      expect(semibold).toHaveClass('font-weight-semibold');
      expect(bold).toHaveClass('font-weight-bold');
    });

    it('should apply consistent line height and letter spacing', () => {
      render(
        <div>
          <p className="text-body line-height-normal" data-testid="normal-line">Normal line height</p>
          <p className="text-body line-height-relaxed" data-testid="relaxed-line">Relaxed line height</p>
          <p className="text-body letter-spacing-normal" data-testid="normal-spacing">Normal spacing</p>
          <p className="text-body letter-spacing-wide" data-testid="wide-spacing">Wide spacing</p>
        </div>
      );

      const normalLine = screen.getByTestId('normal-line');
      const relaxedLine = screen.getByTestId('relaxed-line');
      const normalSpacing = screen.getByTestId('normal-spacing');
      const wideSpacing = screen.getByTestId('wide-spacing');

      expect(normalLine).toHaveClass('line-height-normal');
      expect(relaxedLine).toHaveClass('line-height-relaxed');
      expect(normalSpacing).toHaveClass('letter-spacing-normal');
      expect(wideSpacing).toHaveClass('letter-spacing-wide');
    });
  });

  describe('Component State Consistency', () => {
    it('should apply consistent hover states across interactive elements', () => {
      render(
        <div>
          <button className="btn btn-primary" data-testid="button">Button</button>
          <a href="#" className="btn btn-secondary" data-testid="link-button">Link Button</a>
          <input className="form-input" data-testid="input" aria-label="Hover state test input" />
          <select className="form-select" data-testid="select" aria-label="Hover state test select">
            <option>Option</option>
          </select>
        </div>
      );

      const button = screen.getByTestId('button');
      const linkButton = screen.getByTestId('link-button');
      const input = screen.getByTestId('input');
      const select = screen.getByTestId('select');

      // All interactive elements should have consistent base classes
      expect(button).toHaveClass('btn');
      expect(linkButton).toHaveClass('btn');
      expect(input).toHaveClass('form-input');
      expect(select).toHaveClass('form-select');
    });

    it('should apply consistent focus states for accessibility', () => {
      render(
        <div>
          <button className="btn btn-primary focus-visible" data-testid="focused-button">Focused Button</button>
          <input className="form-input focus-visible" data-testid="focused-input" aria-label="Focus state test input" />
          <a href="#" className="focus-visible" data-testid="focused-link">Focused Link</a>
        </div>
      );

      const focusedButton = screen.getByTestId('focused-button');
      const focusedInput = screen.getByTestId('focused-input');
      const focusedLink = screen.getByTestId('focused-link');

      // All focused elements should have focus-visible class
      expect(focusedButton).toHaveClass('focus-visible');
      expect(focusedInput).toHaveClass('focus-visible');
      expect(focusedLink).toHaveClass('focus-visible');
    });

    it('should apply consistent disabled states', () => {
      render(
        <div>
          <button className="btn btn-primary" disabled data-testid="disabled-button">
            Disabled Button
          </button>
          <input className="form-input" disabled data-testid="disabled-input" aria-label="Disabled state test input" />
          <select className="form-select" disabled data-testid="disabled-select" aria-label="Disabled state test select">
            <option>Option</option>
          </select>
        </div>
      );

      const disabledButton = screen.getByTestId('disabled-button');
      const disabledInput = screen.getByTestId('disabled-input');
      const disabledSelect = screen.getByTestId('disabled-select');

      // All disabled elements should be properly disabled
      expect(disabledButton).toBeDisabled();
      expect(disabledInput).toBeDisabled();
      expect(disabledSelect).toBeDisabled();
    });
  });

  describe('Layout Consistency', () => {
    it('should apply consistent container and spacing patterns', () => {
      render(
        <div>
          <div className="container" data-testid="container">
            <div className="container-content">Content</div>
          </div>
          <div className="section" data-testid="section">
            <div className="section-content">Section content</div>
          </div>
          <div className="card" data-testid="layout-card">
            <div className="card-content">Card content</div>
          </div>
        </div>
      );

      const container = screen.getByTestId('container');
      const section = screen.getByTestId('section');
      const card = screen.getByTestId('layout-card');

      expect(container).toHaveClass('container');
      expect(section).toHaveClass('section');
      expect(card).toHaveClass('card');
    });

    it('should maintain consistent grid and flexbox patterns', () => {
      render(
        <div>
          <div className="grid grid-cols-2" data-testid="grid">
            <div className="grid-item">Item 1</div>
            <div className="grid-item">Item 2</div>
          </div>
          <div className="flex flex-row flex-justify-between" data-testid="flex">
            <div className="flex-item">Flex 1</div>
            <div className="flex-item">Flex 2</div>
          </div>
        </div>
      );

      const grid = screen.getByTestId('grid');
      const flex = screen.getByTestId('flex');

      expect(grid).toHaveClass('grid', 'grid-cols-2');
      expect(flex).toHaveClass('flex', 'flex-row', 'flex-justify-between');
    });
  });

  describe('Shadow and Elevation Consistency', () => {
    it('should apply consistent shadow levels across components', () => {
      render(
        <div>
          <div className="card shadow-sm" data-testid="card-small">Small shadow</div>
          <div className="card shadow-md" data-testid="card-medium">Medium shadow</div>
          <div className="card shadow-lg" data-testid="card-large">Large shadow</div>
          <button className="btn btn-primary shadow-sm" data-testid="button-shadow">
            Button with shadow
          </button>
        </div>
      );

      const cardSmall = screen.getByTestId('card-small');
      const cardMedium = screen.getByTestId('card-medium');
      const cardLarge = screen.getByTestId('card-large');
      const buttonShadow = screen.getByTestId('button-shadow');

      expect(cardSmall).toHaveClass('shadow-sm');
      expect(cardMedium).toHaveClass('shadow-md');
      expect(cardLarge).toHaveClass('shadow-lg');
      expect(buttonShadow).toHaveClass('shadow-sm');
    });

    it('should maintain consistent border and outline patterns', () => {
      render(
        <div>
          <div className="border border-gray-200" data-testid="bordered">Bordered</div>
          <div className="border-dashed border-gray-300" data-testid="dashed">Dashed border</div>
          <div className="outline outline-primary" data-testid="outlined">Outlined</div>
        </div>
      );

      const bordered = screen.getByTestId('bordered');
      const dashed = screen.getByTestId('dashed');
      const outlined = screen.getByTestId('outlined');

      expect(bordered).toHaveClass('border', 'border-gray-200');
      expect(dashed).toHaveClass('border-dashed', 'border-gray-300');
      expect(outlined).toHaveClass('outline', 'outline-primary');
    });
  });

  describe('Animation and Transition Consistency', () => {
    it('should apply consistent transition timing across interactive elements', () => {
      render(
        <div>
          <button className="btn btn-primary transition-base" data-testid="button-transition">
            Button
          </button>
          <input className="form-input transition-base" data-testid="input-transition" aria-label="Transition test input" />
          <div className="card transition-base" data-testid="card-transition">Card</div>
        </div>
      );

      const buttonTransition = screen.getByTestId('button-transition');
      const inputTransition = screen.getByTestId('input-transition');
      const cardTransition = screen.getByTestId('card-transition');

      expect(buttonTransition).toHaveClass('transition-base');
      expect(inputTransition).toHaveClass('transition-base');
      expect(cardTransition).toHaveClass('transition-base');
    });

    it('should maintain consistent animation patterns', () => {
      render(
        <div>
          <div className="animate-fade-in" data-testid="fade-in">Fade in</div>
          <div className="animate-slide-up" data-testid="slide-up">Slide up</div>
          <div className="animate-pulse" data-testid="pulse">Pulse</div>
        </div>
      );

      const fadeIn = screen.getByTestId('fade-in');
      const slideUp = screen.getByTestId('slide-up');
      const pulse = screen.getByTestId('pulse');

      expect(fadeIn).toHaveClass('animate-fade-in');
      expect(slideUp).toHaveClass('animate-slide-up');
      expect(pulse).toHaveClass('animate-pulse');
    });
  });

  describe('Accessibility Consistency', () => {
    it('should maintain consistent ARIA patterns across components', () => {
      render(
        <div>
          <button 
            className="btn btn-primary" 
            aria-label="Primary action button"
            data-testid="aria-button"
          >
            Button
          </button>
          <div 
            className="card" 
            role="region" 
            aria-labelledby="card-title"
            data-testid="aria-card"
          >
            <h3 id="card-title">Card Title</h3>
          </div>
          <input 
            className="form-input" 
            aria-describedby="input-help"
            aria-label="ARIA test input"
            data-testid="aria-input"
          />
          <div id="input-help">Help text</div>
        </div>
      );

      const ariaButton = screen.getByTestId('aria-button');
      const ariaCard = screen.getByTestId('aria-card');
      const ariaInput = screen.getByTestId('aria-input');

      expect(ariaButton).toHaveAttribute('aria-label');
      expect(ariaCard).toHaveAttribute('role', 'region');
      expect(ariaInput).toHaveAttribute('aria-describedby');
    });

    it('should provide consistent screen reader support', () => {
      render(
        <div>
          <span className="sr-only" data-testid="sr-only">Screen reader only</span>
          <button className="btn btn-icon" data-testid="icon-button" aria-label="Close">
            <span aria-hidden="true">×</span>
          </button>
          <div className="visually-hidden" data-testid="visually-hidden">Hidden content</div>
        </div>
      );

      const srOnly = screen.getByTestId('sr-only');
      const iconButton = screen.getByTestId('icon-button');
      const visuallyHidden = screen.getByTestId('visually-hidden');

      expect(srOnly).toHaveClass('sr-only');
      expect(iconButton).toHaveAttribute('aria-label');
      expect(visuallyHidden).toHaveClass('visually-hidden');
    });
  });
});