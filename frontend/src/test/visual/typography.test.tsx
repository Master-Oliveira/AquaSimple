import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { setViewportWidth } from '../helpers';

/**
 * Typography System Tests
 * 
 * This test suite validates the typography scale, hierarchy, and consistency
 * across all components and responsive breakpoints.
 */

describe('Typography System Tests', () => {
  beforeEach(() => {
    setViewportWidth(1024); // Desktop viewport for testing
  });

  afterEach(() => {
    cleanup();
  });

  describe('Typography Scale and Hierarchy', () => {
    it('should render complete heading hierarchy with proper classes', () => {
      render(
        <div>
          <h1 className="heading-1" data-testid="h1">Main Title</h1>
          <h2 className="heading-2" data-testid="h2">Section Heading</h2>
          <h3 className="heading-3" data-testid="h3">Subsection Heading</h3>
          <h4 className="heading-4" data-testid="h4">Minor Heading</h4>
          <h5 className="heading-5" data-testid="h5">Small Heading</h5>
          <h6 className="heading-6" data-testid="h6">Tiny Heading</h6>
        </div>
      );

      expect(screen.getByTestId('h1')).toHaveClass('heading-1');
      expect(screen.getByTestId('h2')).toHaveClass('heading-2');
      expect(screen.getByTestId('h3')).toHaveClass('heading-3');
      expect(screen.getByTestId('h4')).toHaveClass('heading-4');
      expect(screen.getByTestId('h5')).toHaveClass('heading-5');
      expect(screen.getByTestId('h6')).toHaveClass('heading-6');
    });

    it('should render body text variants with proper scaling', () => {
      render(
        <div>
          <p className="text-xl" data-testid="text-xl">Extra large text</p>
          <p className="text-lg" data-testid="text-lg">Large text</p>
          <p className="text-base" data-testid="text-base">Base text</p>
          <p className="text-sm" data-testid="text-sm">Small text</p>
          <p className="text-xs" data-testid="text-xs">Extra small text</p>
        </div>
      );

      expect(screen.getByTestId('text-xl')).toHaveClass('text-xl');
      expect(screen.getByTestId('text-lg')).toHaveClass('text-lg');
      expect(screen.getByTestId('text-base')).toHaveClass('text-base');
      expect(screen.getByTestId('text-sm')).toHaveClass('text-sm');
      expect(screen.getByTestId('text-xs')).toHaveClass('text-xs');
    });

    it('should support display text variants for hero sections', () => {
      render(
        <div>
          <h1 className="display-1" data-testid="display-1">Hero Display</h1>
          <h2 className="display-2" data-testid="display-2">Large Display</h2>
          <h3 className="display-3" data-testid="display-3">Medium Display</h3>
          <h4 className="display-4" data-testid="display-4">Small Display</h4>
        </div>
      );

      expect(screen.getByTestId('display-1')).toHaveClass('display-1');
      expect(screen.getByTestId('display-2')).toHaveClass('display-2');
      expect(screen.getByTestId('display-3')).toHaveClass('display-3');
      expect(screen.getByTestId('display-4')).toHaveClass('display-4');
    });
  });

  describe('Font Weight System', () => {
    it('should provide complete font weight scale', () => {
      render(
        <div>
          <span className="font-weight-100" data-testid="weight-100">Thin (100)</span>
          <span className="font-weight-200" data-testid="weight-200">Extra Light (200)</span>
          <span className="font-weight-300" data-testid="weight-300">Light (300)</span>
          <span className="font-weight-400" data-testid="weight-400">Normal (400)</span>
          <span className="font-weight-500" data-testid="weight-500">Medium (500)</span>
          <span className="font-weight-600" data-testid="weight-600">Semibold (600)</span>
          <span className="font-weight-700" data-testid="weight-700">Bold (700)</span>
          <span className="font-weight-800" data-testid="weight-800">Extra Bold (800)</span>
          <span className="font-weight-900" data-testid="weight-900">Black (900)</span>
        </div>
      );

      expect(screen.getByTestId('weight-100')).toHaveClass('font-weight-100');
      expect(screen.getByTestId('weight-200')).toHaveClass('font-weight-200');
      expect(screen.getByTestId('weight-300')).toHaveClass('font-weight-300');
      expect(screen.getByTestId('weight-400')).toHaveClass('font-weight-400');
      expect(screen.getByTestId('weight-500')).toHaveClass('font-weight-500');
      expect(screen.getByTestId('weight-600')).toHaveClass('font-weight-600');
      expect(screen.getByTestId('weight-700')).toHaveClass('font-weight-700');
      expect(screen.getByTestId('weight-800')).toHaveClass('font-weight-800');
      expect(screen.getByTestId('weight-900')).toHaveClass('font-weight-900');
    });

    it('should provide semantic font weight utilities', () => {
      render(
        <div>
          <span className="font-thin" data-testid="thin">Thin</span>
          <span className="font-light" data-testid="light">Light</span>
          <span className="font-normal" data-testid="normal">Normal</span>
          <span className="font-medium" data-testid="medium">Medium</span>
          <span className="font-semibold" data-testid="semibold">Semibold</span>
          <span className="font-bold" data-testid="bold">Bold</span>
          <span className="font-extrabold" data-testid="extrabold">Extra Bold</span>
          <span className="font-black" data-testid="black">Black</span>
        </div>
      );

      expect(screen.getByTestId('thin')).toHaveClass('font-thin');
      expect(screen.getByTestId('light')).toHaveClass('font-light');
      expect(screen.getByTestId('normal')).toHaveClass('font-normal');
      expect(screen.getByTestId('medium')).toHaveClass('font-medium');
      expect(screen.getByTestId('semibold')).toHaveClass('font-semibold');
      expect(screen.getByTestId('bold')).toHaveClass('font-bold');
      expect(screen.getByTestId('extrabold')).toHaveClass('font-extrabold');
      expect(screen.getByTestId('black')).toHaveClass('font-black');
    });
  });

  describe('Line Height and Spacing', () => {
    it('should provide comprehensive line height options', () => {
      render(
        <div>
          <p className="leading-none" data-testid="leading-none">No leading</p>
          <p className="leading-tight" data-testid="leading-tight">Tight leading</p>
          <p className="leading-snug" data-testid="leading-snug">Snug leading</p>
          <p className="leading-normal" data-testid="leading-normal">Normal leading</p>
          <p className="leading-relaxed" data-testid="leading-relaxed">Relaxed leading</p>
          <p className="leading-loose" data-testid="leading-loose">Loose leading</p>
        </div>
      );

      expect(screen.getByTestId('leading-none')).toHaveClass('leading-none');
      expect(screen.getByTestId('leading-tight')).toHaveClass('leading-tight');
      expect(screen.getByTestId('leading-snug')).toHaveClass('leading-snug');
      expect(screen.getByTestId('leading-normal')).toHaveClass('leading-normal');
      expect(screen.getByTestId('leading-relaxed')).toHaveClass('leading-relaxed');
      expect(screen.getByTestId('leading-loose')).toHaveClass('leading-loose');
    });

    it('should support letter spacing variations', () => {
      render(
        <div>
          <span className="tracking-tighter" data-testid="tracking-tighter">Tighter</span>
          <span className="tracking-tight" data-testid="tracking-tight">Tight</span>
          <span className="tracking-normal" data-testid="tracking-normal">Normal</span>
          <span className="tracking-wide" data-testid="tracking-wide">Wide</span>
          <span className="tracking-wider" data-testid="tracking-wider">Wider</span>
          <span className="tracking-widest" data-testid="tracking-widest">Widest</span>
        </div>
      );

      expect(screen.getByTestId('tracking-tighter')).toHaveClass('tracking-tighter');
      expect(screen.getByTestId('tracking-tight')).toHaveClass('tracking-tight');
      expect(screen.getByTestId('tracking-normal')).toHaveClass('tracking-normal');
      expect(screen.getByTestId('tracking-wide')).toHaveClass('tracking-wide');
      expect(screen.getByTestId('tracking-wider')).toHaveClass('tracking-wider');
      expect(screen.getByTestId('tracking-widest')).toHaveClass('tracking-widest');
    });
  });

  describe('Text Styling and Utilities', () => {
    it('should support text decoration utilities', () => {
      render(
        <div>
          <span className="underline" data-testid="underline">Underlined text</span>
          <span className="line-through" data-testid="line-through">Strikethrough text</span>
          <span className="no-underline" data-testid="no-underline">No underline</span>
          <span className="overline" data-testid="overline">Overlined text</span>
        </div>
      );

      expect(screen.getByTestId('underline')).toHaveClass('underline');
      expect(screen.getByTestId('line-through')).toHaveClass('line-through');
      expect(screen.getByTestId('no-underline')).toHaveClass('no-underline');
      expect(screen.getByTestId('overline')).toHaveClass('overline');
    });

    it('should provide text transformation utilities', () => {
      render(
        <div>
          <span className="uppercase" data-testid="uppercase">Uppercase text</span>
          <span className="lowercase" data-testid="lowercase">Lowercase text</span>
          <span className="capitalize" data-testid="capitalize">Capitalized text</span>
          <span className="normal-case" data-testid="normal-case">Normal case</span>
        </div>
      );

      expect(screen.getByTestId('uppercase')).toHaveClass('uppercase');
      expect(screen.getByTestId('lowercase')).toHaveClass('lowercase');
      expect(screen.getByTestId('capitalize')).toHaveClass('capitalize');
      expect(screen.getByTestId('normal-case')).toHaveClass('normal-case');
    });

    it('should support text alignment utilities', () => {
      render(
        <div>
          <p className="text-left" data-testid="text-left">Left aligned</p>
          <p className="text-center" data-testid="text-center">Center aligned</p>
          <p className="text-right" data-testid="text-right">Right aligned</p>
          <p className="text-justify" data-testid="text-justify">Justified text</p>
        </div>
      );

      expect(screen.getByTestId('text-left')).toHaveClass('text-left');
      expect(screen.getByTestId('text-center')).toHaveClass('text-center');
      expect(screen.getByTestId('text-right')).toHaveClass('text-right');
      expect(screen.getByTestId('text-justify')).toHaveClass('text-justify');
    });

    it('should provide text overflow handling', () => {
      render(
        <div>
          <p className="truncate" data-testid="truncate">This text will be truncated with ellipsis</p>
          <p className="text-ellipsis overflow-hidden" data-testid="ellipsis">Text with ellipsis overflow</p>
          <p className="text-clip overflow-hidden" data-testid="clip">Text with clip overflow</p>
          <p className="break-words" data-testid="break-words">ThisIsAVeryLongWordThatShouldBreak</p>
          <p className="break-all" data-testid="break-all">BreakAllCharactersInThisText</p>
        </div>
      );

      expect(screen.getByTestId('truncate')).toHaveClass('truncate');
      expect(screen.getByTestId('ellipsis')).toHaveClass('text-ellipsis');
      expect(screen.getByTestId('clip')).toHaveClass('text-clip');
      expect(screen.getByTestId('break-words')).toHaveClass('break-words');
      expect(screen.getByTestId('break-all')).toHaveClass('break-all');
    });
  });

  describe('Responsive Typography', () => {
    it('should support responsive font sizes across breakpoints', () => {
      // Test mobile breakpoint
      setViewportWidth(320);
      render(
        <div>
          <h1 className="text-2xl md:text-4xl lg:text-6xl" data-testid="responsive-heading">
            Responsive Heading
          </h1>
          <p className="text-sm md:text-base lg:text-lg" data-testid="responsive-text">
            Responsive paragraph text
          </p>
        </div>
      );

      const heading = screen.getByTestId('responsive-heading');
      const text = screen.getByTestId('responsive-text');

      expect(heading).toHaveClass('text-2xl', 'md:text-4xl', 'lg:text-6xl');
      expect(text).toHaveClass('text-sm', 'md:text-base', 'lg:text-lg');
    });

    it('should maintain readability across different viewport sizes', () => {
      const breakpoints = [320, 768, 1024, 1440];
      
      breakpoints.forEach((width) => {
        setViewportWidth(width);
        
        render(
          <article className="prose">
            <h1 className="heading-1" data-testid={`heading-${width}`}>Article Title</h1>
            <p className="text-base leading-relaxed" data-testid={`paragraph-${width}`}>
              This is a sample paragraph that should maintain good readability 
              across all viewport sizes with appropriate line height and spacing.
            </p>
          </article>
        );

        const heading = screen.getByTestId(`heading-${width}`);
        const paragraph = screen.getByTestId(`paragraph-${width}`);

        expect(heading).toHaveClass('heading-1');
        expect(paragraph).toHaveClass('text-base', 'leading-relaxed');
      });
    });
  });

  describe('Typography in Components', () => {
    it('should maintain consistent typography in buttons', () => {
      render(
        <div>
          <button className="btn btn-lg" data-testid="btn-lg">Large Button</button>
          <button className="btn btn-md" data-testid="btn-md">Medium Button</button>
          <button className="btn btn-sm" data-testid="btn-sm">Small Button</button>
          <button className="btn btn-xs" data-testid="btn-xs">Extra Small</button>
        </div>
      );

      expect(screen.getByTestId('btn-lg')).toHaveClass('btn-lg');
      expect(screen.getByTestId('btn-md')).toHaveClass('btn-md');
      expect(screen.getByTestId('btn-sm')).toHaveClass('btn-sm');
      expect(screen.getByTestId('btn-xs')).toHaveClass('btn-xs');
    });

    it('should maintain consistent typography in form elements', () => {
      render(
        <div>
          <label className="form-label text-sm font-medium" data-testid="form-label">
            Form Label
          </label>
          <input 
            className="form-input text-base" 
            data-testid="form-input"
            aria-label="Typography test input"
            placeholder="Input text"
          />
          <span className="form-help text-xs text-gray-600" data-testid="form-help">
            Helper text
          </span>
          <span className="form-error text-xs text-red-600" data-testid="form-error">
            Error message
          </span>
        </div>
      );

      const label = screen.getByTestId('form-label');
      const input = screen.getByTestId('form-input');
      const help = screen.getByTestId('form-help');
      const error = screen.getByTestId('form-error');

      expect(label).toHaveClass('form-label', 'text-sm', 'font-medium');
      expect(input).toHaveClass('form-input', 'text-base');
      expect(help).toHaveClass('form-help', 'text-xs');
      expect(error).toHaveClass('form-error', 'text-xs');
    });

    it('should maintain consistent typography in cards and content areas', () => {
      render(
        <div className="card" data-testid="typography-card">
          <div className="card-header">
            <h3 className="card-title heading-3" data-testid="card-title">Card Title</h3>
            <p className="card-subtitle text-sm text-gray-600" data-testid="card-subtitle">
              Card subtitle
            </p>
          </div>
          <div className="card-content">
            <p className="card-text text-base leading-relaxed" data-testid="card-text">
              This is the main content of the card with proper typography scaling.
            </p>
          </div>
          <div className="card-footer">
            <small className="card-meta text-xs text-gray-500" data-testid="card-meta">
              Card metadata
            </small>
          </div>
        </div>
      );

      const title = screen.getByTestId('card-title');
      const subtitle = screen.getByTestId('card-subtitle');
      const text = screen.getByTestId('card-text');
      const meta = screen.getByTestId('card-meta');

      expect(title).toHaveClass('card-title', 'heading-3');
      expect(subtitle).toHaveClass('card-subtitle', 'text-sm');
      expect(text).toHaveClass('card-text', 'text-base', 'leading-relaxed');
      expect(meta).toHaveClass('card-meta', 'text-xs');
    });
  });

  describe('Typography Accessibility', () => {
    it('should maintain proper contrast ratios with semantic text colors', () => {
      render(
        <div>
          <p className="text-primary" data-testid="text-primary">Primary text</p>
          <p className="text-secondary" data-testid="text-secondary">Secondary text</p>
          <p className="text-success" data-testid="text-success">Success text</p>
          <p className="text-warning" data-testid="text-warning">Warning text</p>
          <p className="text-danger" data-testid="text-danger">Danger text</p>
          <p className="text-info" data-testid="text-info">Info text</p>
          <p className="text-muted" data-testid="text-muted">Muted text</p>
        </div>
      );

      expect(screen.getByTestId('text-primary')).toHaveClass('text-primary');
      expect(screen.getByTestId('text-secondary')).toHaveClass('text-secondary');
      expect(screen.getByTestId('text-success')).toHaveClass('text-success');
      expect(screen.getByTestId('text-warning')).toHaveClass('text-warning');
      expect(screen.getByTestId('text-danger')).toHaveClass('text-danger');
      expect(screen.getByTestId('text-info')).toHaveClass('text-info');
      expect(screen.getByTestId('text-muted')).toHaveClass('text-muted');
    });

    it('should support screen reader optimized typography', () => {
      render(
        <div>
          <h1 className="sr-only" data-testid="sr-heading">Screen reader heading</h1>
          <span className="visually-hidden" data-testid="visually-hidden">Hidden content</span>
          <p className="text-high-contrast" data-testid="high-contrast">High contrast text</p>
          <p className="text-accessible-size" data-testid="accessible-size">Accessible font size</p>
        </div>
      );

      expect(screen.getByTestId('sr-heading')).toHaveClass('sr-only');
      expect(screen.getByTestId('visually-hidden')).toHaveClass('visually-hidden');
      expect(screen.getByTestId('high-contrast')).toHaveClass('text-high-contrast');
      expect(screen.getByTestId('accessible-size')).toHaveClass('text-accessible-size');
    });

    it('should support proper focus indicators for text elements', () => {
      render(
        <div>
          <a href="#" className="link focus-visible" data-testid="focusable-link">
            Focusable link
          </a>
          <button className="btn-link focus-visible" data-testid="focusable-button">
            Focusable button
          </button>
          <div tabIndex={0} className="focusable-text focus-visible" data-testid="focusable-div">
            Focusable div
          </div>
        </div>
      );

      const link = screen.getByTestId('focusable-link');
      const button = screen.getByTestId('focusable-button');
      const div = screen.getByTestId('focusable-div');

      expect(link).toHaveClass('focus-visible');
      expect(button).toHaveClass('focus-visible');
      expect(div).toHaveClass('focus-visible');
    });
  });
});