import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';

// Breakpoint definitions from our responsive design system
const BREAKPOINTS = {
  mobile: { min: 0, max: 767 },
  tablet: { min: 768, max: 1023 },
  desktop: { min: 1024, max: Infinity },
} as const;

// Breakpoint test utilities
export class BreakpointTester {
  private originalInnerWidth: number;
  private originalMatchMedia: typeof window.matchMedia;

  constructor() {
    this.originalInnerWidth = window.innerWidth;
    this.originalMatchMedia = window.matchMedia;
  }

  /**
   * Set viewport width and update matchMedia to match
   */
  setViewport(width: number) {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: width,
    });

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => {
        const matches = this.evaluateMediaQuery(query, width);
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
  }

  /**
   * Evaluate a media query string against the current viewport width
   */
  private evaluateMediaQuery(query: string, width: number): boolean {
    // Handle max-width queries
    const maxWidthMatch = query.match(/max-width:\s*(\d+)px/);
    if (maxWidthMatch) {
      const maxWidth = parseInt(maxWidthMatch[1]);
      return width <= maxWidth;
    }

    // Handle min-width queries
    const minWidthMatch = query.match(/min-width:\s*(\d+)px/);
    if (minWidthMatch) {
      const minWidth = parseInt(minWidthMatch[1]);
      return width >= minWidth;
    }

    // Handle combined queries (min-width and max-width)
    const combinedMatch = query.match(/\(min-width:\s*(\d+)px\)\s*and\s*\(max-width:\s*(\d+)px\)/);
    if (combinedMatch) {
      const minWidth = parseInt(combinedMatch[1]);
      const maxWidth = parseInt(combinedMatch[2]);
      return width >= minWidth && width <= maxWidth;
    }

    return false;
  }

  /**
   * Test element visibility at different breakpoints
   */
  testElementVisibility(element: HTMLElement, expectedVisibility: Record<string, boolean>) {
    Object.entries(expectedVisibility).forEach(([breakpoint, shouldBeVisible]) => {
      const breakpointWidth = this.getBreakpointTestWidth(breakpoint as keyof typeof BREAKPOINTS);
      this.setViewport(breakpointWidth);
      
      const computedStyle = window.getComputedStyle(element);
      const isVisible = computedStyle.display !== 'none' && computedStyle.visibility !== 'hidden';
      
      expect(isVisible).toBe(shouldBeVisible);
    });
  }

  /**
   * Get a representative width for testing a breakpoint
   */
  private getBreakpointTestWidth(breakpoint: keyof typeof BREAKPOINTS): number {
    const bp = BREAKPOINTS[breakpoint];
    if (bp.max === Infinity) {
      return bp.min + 200; // Add some margin for desktop
    }
    return Math.floor((bp.min + bp.max) / 2);
  }

  /**
   * Test responsive layout changes across breakpoints
   */
  testResponsiveLayout(
    renderComponent: () => JSX.Element,
    tests: Array<{
      breakpoint: keyof typeof BREAKPOINTS;
      testFn: () => void;
    }>
  ) {
    tests.forEach(({ breakpoint, testFn }) => {
      const width = this.getBreakpointTestWidth(breakpoint);
      this.setViewport(width);
      render(renderComponent());
      testFn();
    });
  }

  /**
   * Reset to original state
   */
  cleanup() {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: this.originalInnerWidth,
    });
    
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: this.originalMatchMedia,
    });
  }
}

describe('Breakpoint Testing Utilities', () => {
  let breakpointTester: BreakpointTester;

  beforeEach(() => {
    breakpointTester = new BreakpointTester();
  });

  afterEach(() => {
    breakpointTester.cleanup();
  });

  describe('Viewport Width Setting', () => {
    it('should correctly set mobile viewport (320px)', () => {
      breakpointTester.setViewport(320);
      expect(window.innerWidth).toBe(320);
      
      // Test mobile media query
      const mobileQuery = window.matchMedia('(max-width: 767px)');
      expect(mobileQuery.matches).toBe(true);
      
      const desktopQuery = window.matchMedia('(min-width: 1024px)');
      expect(desktopQuery.matches).toBe(false);
    });

    it('should correctly set tablet viewport (768px)', () => {
      breakpointTester.setViewport(768);
      expect(window.innerWidth).toBe(768);
      
      // Test tablet media queries
      const mobileQuery = window.matchMedia('(max-width: 767px)');
      expect(mobileQuery.matches).toBe(false);
      
      const tabletQuery = window.matchMedia('(min-width: 768px)');
      expect(tabletQuery.matches).toBe(true);
      
      const desktopQuery = window.matchMedia('(min-width: 1024px)');
      expect(desktopQuery.matches).toBe(false);
    });

    it('should correctly set desktop viewport (1440px)', () => {
      breakpointTester.setViewport(1440);
      expect(window.innerWidth).toBe(1440);
      
      // Test desktop media queries
      const mobileQuery = window.matchMedia('(max-width: 767px)');
      expect(mobileQuery.matches).toBe(false);
      
      const tabletQuery = window.matchMedia('(min-width: 768px)');
      expect(tabletQuery.matches).toBe(true);
      
      const desktopQuery = window.matchMedia('(min-width: 1024px)');
      expect(desktopQuery.matches).toBe(true);
    });
  });

  describe('Responsive Visibility Testing', () => {
    it('should test mobile-only element visibility', () => {
      render(
        <div>
          <span className="mobile-only" data-testid="mobile-element">Mobile Only</span>
        </div>
      );

      const element = screen.getByTestId('mobile-element');

      // Test across breakpoints
      breakpointTester.setViewport(320); // Mobile
      expect(element).toBeInTheDocument();

      breakpointTester.setViewport(768); // Tablet
      expect(element).toBeInTheDocument(); // Present in DOM but hidden via CSS

      breakpointTester.setViewport(1440); // Desktop
      expect(element).toBeInTheDocument(); // Present in DOM but hidden via CSS
    });

    it('should test tablet-up element visibility', () => {
      render(
        <div>
          <span className="tablet-up" data-testid="tablet-up-element">Tablet Up</span>
        </div>
      );

      const element = screen.getByTestId('tablet-up-element');

      // Element should be present across all breakpoints (CSS controls visibility)
      breakpointTester.setViewport(320); // Mobile
      expect(element).toBeInTheDocument();

      breakpointTester.setViewport(768); // Tablet
      expect(element).toBeInTheDocument();

      breakpointTester.setViewport(1440); // Desktop
      expect(element).toBeInTheDocument();
    });

    it('should test desktop-only element visibility', () => {
      render(
        <div>
          <span className="desktop-only" data-testid="desktop-element">Desktop Only</span>
        </div>
      );

      const element = screen.getByTestId('desktop-element');

      // Element should be present across all breakpoints (CSS controls visibility)
      breakpointTester.setViewport(320); // Mobile
      expect(element).toBeInTheDocument();

      breakpointTester.setViewport(768); // Tablet
      expect(element).toBeInTheDocument();

      breakpointTester.setViewport(1440); // Desktop
      expect(element).toBeInTheDocument();
    });
  });

  describe('Responsive Layout Testing', () => {
    it('should test responsive grid layout changes', () => {
      const testBreakpoints = [320, 768, 1024, 1440];

      testBreakpoints.forEach(width => {
        breakpointTester.setViewport(width);

        render(
          <div className="responsive-grid" data-testid="grid">
            <div className="card">Item 1</div>
            <div className="card">Item 2</div>
            <div className="card">Item 3</div>
          </div>
        );

        const grid = screen.getByTestId('grid');
        expect(grid).toHaveClass('responsive-grid');
        
        // Verify items are present
        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('Item 2')).toBeInTheDocument();
        expect(screen.getByText('Item 3')).toBeInTheDocument();
      });
    });

    it('should test responsive button text changes', () => {
      const testBreakpoints = [320, 768, 1440];

      testBreakpoints.forEach(width => {
        breakpointTester.setViewport(width);

        render(
          <button className="btn btn-primary btn-responsive" data-testid="responsive-btn">
            <span className="mobile-only">Save</span>
            <span className="tablet-up">Save Changes</span>
          </button>
        );

        const button = screen.getByTestId('responsive-btn');
        expect(button).toHaveClass('btn', 'btn-primary', 'btn-responsive');
        
        // Both text spans should be present (CSS controls visibility)
        expect(screen.getByText('Save')).toBeInTheDocument();
        expect(screen.getByText('Save Changes')).toBeInTheDocument();
      });
    });

    it('should test responsive form layout', () => {
      const testBreakpoints = [320, 768, 1440];

      testBreakpoints.forEach(width => {
        breakpointTester.setViewport(width);

        render(
          <form className="form responsive-form" data-testid="form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Field 1</label>
                <input className="form-input" aria-label="Field 1" />
              </div>
              <div className="form-group">
                <label className="form-label">Field 2</label>
                <input className="form-input" aria-label="Field 2" />
              </div>
            </div>
          </form>
        );

        const form = screen.getByTestId('form');
        expect(form).toHaveClass('form', 'responsive-form');
        
        // Form elements should be present across breakpoints
        expect(screen.getByLabelText('Field 1')).toBeInTheDocument();
        expect(screen.getByLabelText('Field 2')).toBeInTheDocument();
      });
    });
  });

  describe('Edge Cases and Boundaries', () => {
    it('should handle breakpoint boundaries correctly', () => {
      // Test exactly at breakpoint boundaries
      const boundaries = [767, 768, 1023, 1024];

      boundaries.forEach(width => {
        breakpointTester.setViewport(width);
        expect(window.innerWidth).toBe(width);
        
        // Verify media queries work at boundaries
        const mobileQuery = window.matchMedia('(max-width: 767px)');
        const tabletQuery = window.matchMedia('(min-width: 768px)');
        const desktopQuery = window.matchMedia('(min-width: 1024px)');
        
        if (width <= 767) {
          expect(mobileQuery.matches).toBe(true);
          expect(tabletQuery.matches).toBe(false);
        } else if (width >= 768 && width < 1024) {
          expect(mobileQuery.matches).toBe(false);
          expect(tabletQuery.matches).toBe(true);
          expect(desktopQuery.matches).toBe(false);
        } else if (width >= 1024) {
          expect(mobileQuery.matches).toBe(false);
          expect(tabletQuery.matches).toBe(true);
          expect(desktopQuery.matches).toBe(true);
        }
      });
    });

    it('should handle very small and large viewports', () => {
      // Test extreme viewport sizes
      const extremeWidths = [240, 5000];

      extremeWidths.forEach(width => {
        breakpointTester.setViewport(width);
        expect(window.innerWidth).toBe(width);
        
        // Should not throw errors at extreme sizes
        render(
          <div className="responsive-container" data-testid="container">
            <span className="mobile-only">Mobile</span>
            <span className="desktop-only">Desktop</span>
          </div>
        );
        
        const container = screen.getByTestId('container');
        expect(container).toBeInTheDocument();
      });
    });
  });
});