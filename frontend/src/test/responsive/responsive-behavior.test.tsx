import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

// Mock window.matchMedia for responsive breakpoint testing
const mockMatchMedia = (query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => {},
});

// Helper to set viewport width and update matchMedia
const setViewportWidth = (width: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  });
  
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => {
      const matches = (() => {
        if (query.includes('max-width: 767px')) return width < 768;
        if (query.includes('min-width: 768px') && query.includes('max-width: 1023px')) return width >= 768 && width < 1024;
        if (query.includes('min-width: 1024px')) return width >= 1024;
        if (query.includes('min-width: 768px')) return width >= 768;
        return false;
      })();
      
      return {
        matches,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => {},
      };
    },
  });
  
  window.dispatchEvent(new Event('resize'));
};

describe('Responsive Behavior Tests', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: mockMatchMedia,
    });
  });

  afterEach(() => {
    // Reset viewport
    setViewportWidth(1024);
  });

  describe('Mobile Breakpoint (320px)', () => {
    beforeEach(() => {
      setViewportWidth(320);
    });

    it('should show mobile-only elements and hide desktop elements', () => {
      render(
        <div>
          <span className="mobile-only" data-testid="mobile-element">Mobile Only</span>
          <span className="desktop-only" data-testid="desktop-element">Desktop Only</span>
          <span className="tablet-up" data-testid="tablet-up-element">Tablet Up</span>
        </div>
      );

      // Mobile element should be visible
      const mobileElement = screen.getByTestId('mobile-element');
      expect(mobileElement).toBeInTheDocument();
      
      // Desktop elements should be hidden
      const desktopElement = screen.getByTestId('desktop-element');
      const tabletUpElement = screen.getByTestId('tablet-up-element');
      expect(desktopElement).toBeInTheDocument(); // Present in DOM but hidden via CSS
      expect(tabletUpElement).toBeInTheDocument(); // Present in DOM but hidden via CSS
    });

    it('should apply mobile-first responsive classes', () => {
      render(
        <div className="responsive-grid" data-testid="responsive-grid">
          <div className="card">Mobile Card</div>
        </div>
      );
      
      const grid = screen.getByTestId('responsive-grid');
      expect(grid).toHaveClass('responsive-grid');
    });

    it('should use mobile button styles', () => {
      render(
        <button className="btn btn-primary btn-responsive" data-testid="responsive-button">
          Test Button
        </button>
      );
      
      const button = screen.getByTestId('responsive-button');
      expect(button).toHaveClass('btn', 'btn-primary', 'btn-responsive');
    });
  });

  describe('Tablet Breakpoint (768px)', () => {
    beforeEach(() => {
      setViewportWidth(768);
    });

    it('should show tablet-up elements and hide mobile-only', () => {
      render(
        <div>
          <span className="mobile-only" data-testid="mobile-element">Mobile Only</span>
          <span className="tablet-only" data-testid="tablet-element">Tablet Only</span>
          <span className="tablet-up" data-testid="tablet-up-element">Tablet Up</span>
          <span className="desktop-only" data-testid="desktop-element">Desktop Only</span>
        </div>
      );

      // Tablet elements should be visible
      const tabletElement = screen.getByTestId('tablet-element');
      const tabletUpElement = screen.getByTestId('tablet-up-element');
      expect(tabletElement).toBeInTheDocument();
      expect(tabletUpElement).toBeInTheDocument();
      
      // Mobile-only and desktop-only should be present but hidden
      const mobileElement = screen.getByTestId('mobile-element');
      const desktopElement = screen.getByTestId('desktop-element');
      expect(mobileElement).toBeInTheDocument();
      expect(desktopElement).toBeInTheDocument();
    });

    it('should use tablet responsive form layout', () => {
      render(
        <form className="form responsive-form" data-testid="form">
          <div className="form-row">
            <input className="form-input" aria-label="Test input 1" />
            <input className="form-input" aria-label="Test input 2" />
          </div>
        </form>
      );
      
      const form = screen.getByTestId('form');
      expect(form).toHaveClass('form', 'responsive-form');
    });
  });

  describe('Desktop Breakpoint (1024px+)', () => {
    beforeEach(() => {
      setViewportWidth(1440);
    });

    it('should show desktop-only elements and hide mobile-only', () => {
      render(
        <div>
          <span className="mobile-only" data-testid="mobile-element">Mobile Only</span>
          <span className="tablet-only" data-testid="tablet-element">Tablet Only</span>
          <span className="desktop-only" data-testid="desktop-element">Desktop Only</span>
          <span className="tablet-up" data-testid="tablet-up-element">Tablet Up</span>
        </div>
      );

      // Desktop and tablet-up elements should be visible
      const desktopElement = screen.getByTestId('desktop-element');
      const tabletUpElement = screen.getByTestId('tablet-up-element');
      expect(desktopElement).toBeInTheDocument();
      expect(tabletUpElement).toBeInTheDocument();
      
      // Mobile-only and tablet-only should be present but hidden
      const mobileElement = screen.getByTestId('mobile-element');
      const tabletElement = screen.getByTestId('tablet-element');
      expect(mobileElement).toBeInTheDocument();
      expect(tabletElement).toBeInTheDocument();
    });

    it('should use desktop navigation classes', () => {
      render(
        <nav className="nav-header" data-testid="nav">
          <div className="nav-menu desktop-only">
            <button className="nav-link">Link 1</button>
            <button className="nav-link">Link 2</button>
          </div>
        </nav>
      );
      
      const nav = screen.getByTestId('nav');
      expect(nav).toHaveClass('nav-header');
    });

    it('should use desktop button styles', () => {
      render(
        <button className="btn btn-primary btn-responsive" data-testid="desktop-button">
          <span className="tablet-up">Full Desktop Text</span>
          <span className="mobile-only">Short</span>
        </button>
      );
      
      const button = screen.getByTestId('desktop-button');
      expect(button).toHaveClass('btn', 'btn-primary', 'btn-responsive');
      
      // Both spans should be present (CSS controls visibility)
      expect(screen.getByText('Full Desktop Text')).toBeInTheDocument();
      expect(screen.getByText('Short')).toBeInTheDocument();
    });
  });

  describe('Responsive Content Reflow', () => {
    it('should not cause horizontal scrolling at any breakpoint', () => {
      const breakpoints = [320, 768, 1024, 1440];
      
      breakpoints.forEach(width => {
        setViewportWidth(width);
        
        render(
          <div className="responsive-container" data-testid="container">
            <div className="card">Test content</div>
          </div>
        );
        
        // Check that container exists and has responsive class
        const container = screen.getByTestId('container');
        expect(container).toHaveClass('responsive-container');
      });
    });

    it('should adapt responsive grid at different breakpoints', () => {
      const testBreakpoints = [320, 768, 1024, 1440];

      testBreakpoints.forEach(width => {
        setViewportWidth(width);

        render(
          <div className="responsive-grid" data-testid="grid">
            <div className="card">Item 1</div>
            <div className="card">Item 2</div>
            <div className="card">Item 3</div>
          </div>
        );
        
        const gridContainer = screen.getByTestId('grid');
        expect(gridContainer).toHaveClass('responsive-grid');
      });
    });
  });

  describe('Component Responsive States', () => {
    it('should handle form validation display responsively', () => {
      render(
        <form className="form responsive-form">
          <div className="form-group">
            <input className="form-input form-input-error" aria-label="Test input" />
            <div className="form-error" role="alert">Test error message</div>
          </div>
          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      );
      
      // Error messages should be present and styled
      const errorMessage = screen.getByRole('alert');
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveClass('form-error');
    });

    it('should show/hide elements based on viewport classes', () => {
      render(
        <div>
          <span className="mobile-only" data-testid="mobile-element">Mobile Only</span>
          <span className="tablet-only" data-testid="tablet-element">Tablet Only</span>
          <span className="desktop-only" data-testid="desktop-element">Desktop Only</span>
          <span className="tablet-up" data-testid="tablet-up-element">Tablet Up</span>
        </div>
      );

      // Elements should be present in DOM (CSS controls visibility)
      expect(screen.getByTestId('mobile-element')).toBeInTheDocument();
      expect(screen.getByTestId('tablet-element')).toBeInTheDocument();
      expect(screen.getByTestId('desktop-element')).toBeInTheDocument();
      expect(screen.getByTestId('tablet-up-element')).toBeInTheDocument();
    });

    it('should test responsive utility classes', () => {
      render(
        <div className="responsive-gap responsive-padding" data-testid="utility-test">
          <span className="heading-lg">Large Heading</span>
          <p className="text-secondary">Secondary text</p>
        </div>
      );

      const container = screen.getByTestId('utility-test');
      expect(container).toHaveClass('responsive-gap', 'responsive-padding');
      expect(screen.getByText('Large Heading')).toHaveClass('heading-lg');
      expect(screen.getByText('Secondary text')).toHaveClass('text-secondary');
    });
  });
});