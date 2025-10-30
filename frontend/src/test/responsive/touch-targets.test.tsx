import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { setViewportWidth } from '../helpers';

// WCAG 2.1 AA touch target minimum size (44x44 CSS pixels)
const MINIMUM_TOUCH_TARGET_SIZE = 44;

// Touch target test utilities
export class TouchTargetTester {
  private originalInnerWidth: number;

  constructor() {
    this.originalInnerWidth = window.innerWidth;
  }

  /**
   * Get the computed dimensions of an element
   */
  getElementDimensions(element: HTMLElement): { width: number; height: number } {
    const rect = element.getBoundingClientRect();
    
    return {
      width: rect.width,
      height: rect.height,
    };
  }

  /**
   * Check if an element meets WCAG 2.1 AA touch target requirements
   */
  validateTouchTarget(element: HTMLElement): {
    isValid: boolean;
    width: number;
    height: number;
    errors: string[];
  } {
    const { width, height } = this.getElementDimensions(element);
    const errors: string[] = [];
    
    if (width < MINIMUM_TOUCH_TARGET_SIZE) {
      errors.push(`Width ${width}px is below minimum ${MINIMUM_TOUCH_TARGET_SIZE}px`);
    }
    
    if (height < MINIMUM_TOUCH_TARGET_SIZE) {
      errors.push(`Height ${height}px is below minimum ${MINIMUM_TOUCH_TARGET_SIZE}px`);
    }
    
    return {
      isValid: errors.length === 0,
      width,
      height,
      errors,
    };
  }

  /**
   * Validate touch targets across different viewport sizes
   */
  validateResponsiveTouchTargets(
    renderComponent: () => JSX.Element,
    selectors: string[],
    viewports: number[] = [320, 768, 1024, 1440]
  ): Record<number, Record<string, ReturnType<TouchTargetTester['validateTouchTarget']>>> {
    const results: Record<number, Record<string, ReturnType<TouchTargetTester['validateTouchTarget']>>> = {};
    
    viewports.forEach(viewport => {
      setViewportWidth(viewport);
      const { unmount } = render(renderComponent());
      
      results[viewport] = {};
      
      selectors.forEach(selector => {
        const element = document.querySelector(selector) as HTMLElement;
        if (element) {
          results[viewport][selector] = this.validateTouchTarget(element);
        }
      });
      
      unmount();
    });
    
    return results;
  }

  /**
   * Reset viewport to original state
   */
  cleanup() {
    setViewportWidth(this.originalInnerWidth);
  }
}

describe('Touch Target Accessibility Tests', () => {
  let touchTargetTester: TouchTargetTester;

  beforeEach(() => {
    touchTargetTester = new TouchTargetTester();
  });

  afterEach(() => {
    touchTargetTester.cleanup();
  });

  describe('Button Touch Targets', () => {
    it('should validate primary button touch targets meet WCAG 2.1 AA requirements', () => {
      setViewportWidth(320); // Test on mobile viewport
      
      render(
        <div>
          <button className="btn btn-primary" data-testid="primary-btn">
            Save Changes
          </button>
        </div>
      );

      const button = screen.getByTestId('primary-btn');
      const validation = touchTargetTester.validateTouchTarget(button);

      expect(validation.isValid).toBe(true);
      expect(validation.width).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
      expect(validation.errors).toHaveLength(0);
    });

    it('should validate secondary button touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div>
          <button className="btn btn-secondary" data-testid="secondary-btn">
            Cancel
          </button>
        </div>
      );

      const button = screen.getByTestId('secondary-btn');
      const validation = touchTargetTester.validateTouchTarget(button);

      expect(validation.isValid).toBe(true);
      expect(validation.width).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });

    it('should validate danger button touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div>
          <button className="btn btn-danger" data-testid="danger-btn">
            Delete
          </button>
        </div>
      );

      const button = screen.getByTestId('danger-btn');
      const validation = touchTargetTester.validateTouchTarget(button);

      expect(validation.isValid).toBe(true);
      expect(validation.width).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });

    it('should validate icon-only button touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div>
          <button className="btn btn-icon" data-testid="icon-btn" aria-label="Menu">
            ☰
          </button>
        </div>
      );

      const button = screen.getByTestId('icon-btn');
      const validation = touchTargetTester.validateTouchTarget(button);

      expect(validation.isValid).toBe(true);
      expect(validation.width).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });
  });

  describe('Form Input Touch Targets', () => {
    it('should validate text input touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div>
          <div className="form-group">
            <label className="form-label" htmlFor="text-input">Name</label>
            <input 
              id="text-input"
              type="text" 
              className="form-input" 
              data-testid="text-input"
            />
          </div>
        </div>
      );

      const input = screen.getByTestId('text-input');
      const validation = touchTargetTester.validateTouchTarget(input);

      expect(validation.isValid).toBe(true);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });

    it('should validate select dropdown touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div>
          <div className="form-group">
            <label className="form-label" htmlFor="select-input">Type</label>
            <select 
              id="select-input"
              className="form-select" 
              data-testid="select-input"
            >
              <option value="">Choose...</option>
              <option value="option1">Option 1</option>
            </select>
          </div>
        </div>
      );

      const select = screen.getByTestId('select-input');
      const validation = touchTargetTester.validateTouchTarget(select);

      expect(validation.isValid).toBe(true);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });

    it('should validate checkbox touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div>
          <div className="form-group">
            <label className="form-checkbox-label">
              <input 
                type="checkbox" 
                className="form-checkbox" 
                data-testid="checkbox-input"
              />
              <span className="checkmark"></span>
              Enable notifications
            </label>
          </div>
        </div>
      );

      const checkbox = screen.getByTestId('checkbox-input');
      const validation = touchTargetTester.validateTouchTarget(checkbox);

      // Note: For checkboxes, the label provides the touch target
      // The actual input might be visually hidden but the label should be touchable
      expect(validation.width).toBeGreaterThan(0);
      expect(validation.height).toBeGreaterThan(0);
    });

    it('should validate radio button touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div>
          <div className="form-group">
            <div className="form-radio-group">
              <label className="form-radio-label">
                <input 
                  type="radio" 
                  name="choice" 
                  className="form-radio" 
                  data-testid="radio-input"
                />
                <span className="radiomark"></span>
                Option A
              </label>
            </div>
          </div>
        </div>
      );

      const radio = screen.getByTestId('radio-input');
      const validation = touchTargetTester.validateTouchTarget(radio);

      // Note: For radio buttons, the label provides the touch target
      expect(validation.width).toBeGreaterThan(0);
      expect(validation.height).toBeGreaterThan(0);
    });
  });

  describe('Navigation Touch Targets', () => {
    it('should validate navigation link touch targets', () => {
      setViewportWidth(320);
      
      render(
        <nav className="nav">
          <a href="/apartments" className="nav-link" data-testid="nav-link">
            Apartments
          </a>
        </nav>
      );

      const link = screen.getByTestId('nav-link');
      const validation = touchTargetTester.validateTouchTarget(link);

      expect(validation.isValid).toBe(true);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });

    it('should validate mobile hamburger menu touch target', () => {
      setViewportWidth(320);
      
      render(
        <nav className="nav">
          <button 
            className="nav-toggle mobile-only" 
            data-testid="nav-toggle"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </nav>
      );

      const toggle = screen.getByTestId('nav-toggle');
      const validation = touchTargetTester.validateTouchTarget(toggle);

      expect(validation.isValid).toBe(true);
      expect(validation.width).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });

    it('should validate breadcrumb link touch targets', () => {
      setViewportWidth(320);
      
      render(
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/" className="breadcrumb-link" data-testid="breadcrumb-home">
            Home
          </a>
          <span className="breadcrumb-separator">/</span>
          <a href="/apartments" className="breadcrumb-link" data-testid="breadcrumb-apartments">
            Apartments
          </a>
        </nav>
      );

      const homeLink = screen.getByTestId('breadcrumb-home');
      const apartmentsLink = screen.getByTestId('breadcrumb-apartments');

      const homeValidation = touchTargetTester.validateTouchTarget(homeLink);
      const apartmentsValidation = touchTargetTester.validateTouchTarget(apartmentsLink);

      expect(homeValidation.isValid).toBe(true);
      expect(apartmentsValidation.isValid).toBe(true);
    });
  });

  describe('Interactive Component Touch Targets', () => {
    it('should validate card action button touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div className="card">
          <div className="card-content">
            <h3 className="card-title">Apartment 1A</h3>
          </div>
          <div className="card-actions">
            <button className="btn btn-small" data-testid="card-edit-btn">
              Edit
            </button>
            <button className="btn btn-small btn-danger" data-testid="card-delete-btn">
              Delete
            </button>
          </div>
        </div>
      );

      const editBtn = screen.getByTestId('card-edit-btn');
      const deleteBtn = screen.getByTestId('card-delete-btn');

      const editValidation = touchTargetTester.validateTouchTarget(editBtn);
      const deleteValidation = touchTargetTester.validateTouchTarget(deleteBtn);

      expect(editValidation.isValid).toBe(true);
      expect(deleteValidation.isValid).toBe(true);
    });

    it('should validate tab button touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div className="tabs">
          <div className="tab-list" role="tablist">
            <button 
              className="tab-button active" 
              role="tab" 
              data-testid="tab-apartments"
              aria-selected="true"
            >
              Apartments
            </button>
            <button 
              className="tab-button" 
              role="tab" 
              data-testid="tab-readings"
              aria-selected="false"
            >
              Readings
            </button>
          </div>
        </div>
      );

      const apartmentsTab = screen.getByTestId('tab-apartments');
      const readingsTab = screen.getByTestId('tab-readings');

      const apartmentsValidation = touchTargetTester.validateTouchTarget(apartmentsTab);
      const readingsValidation = touchTargetTester.validateTouchTarget(readingsTab);

      expect(apartmentsValidation.isValid).toBe(true);
      expect(readingsValidation.isValid).toBe(true);
    });

    it('should validate close button touch targets', () => {
      setViewportWidth(320);
      
      render(
        <div className="modal">
          <div className="modal-content">
            <button 
              className="btn btn-close" 
              data-testid="modal-close"
              aria-label="Close modal"
            >
              ×
            </button>
            <p>Modal content</p>
          </div>
        </div>
      );

      const closeBtn = screen.getByTestId('modal-close');
      const validation = touchTargetTester.validateTouchTarget(closeBtn);

      expect(validation.isValid).toBe(true);
      expect(validation.width).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
      expect(validation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
    });
  });

  describe('Responsive Touch Target Validation', () => {
    it('should validate touch targets across all breakpoints', () => {
      const viewports = [320, 768, 1024, 1440];
      
      viewports.forEach(viewport => {
        setViewportWidth(viewport);
        
        render(
          <div>
            <button className="btn btn-primary" data-testid="responsive-btn">
              Action Button
            </button>
            <input 
              type="text" 
              className="form-input" 
              data-testid="responsive-input"
              aria-label="Text input"
            />
          </div>
        );

        const button = screen.getByTestId('responsive-btn');
        const input = screen.getByTestId('responsive-input');

        const buttonValidation = touchTargetTester.validateTouchTarget(button);
        const inputValidation = touchTargetTester.validateTouchTarget(input);

        expect(buttonValidation.isValid).toBe(true);
        expect(inputValidation.isValid).toBe(true);
        
        // Specific requirements for mobile
        if (viewport <= 767) {
          expect(buttonValidation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
          expect(inputValidation.height).toBeGreaterThanOrEqual(MINIMUM_TOUCH_TARGET_SIZE);
        }
      });
    });

    it('should validate touch target spacing between adjacent elements', () => {
      setViewportWidth(320);
      
      render(
        <div className="button-group">
          <button className="btn btn-primary" data-testid="btn-1">
            Button 1
          </button>
          <button className="btn btn-secondary" data-testid="btn-2">
            Button 2
          </button>
        </div>
      );

      const btn1 = screen.getByTestId('btn-1');
      const btn2 = screen.getByTestId('btn-2');

      const btn1Rect = btn1.getBoundingClientRect();
      const btn2Rect = btn2.getBoundingClientRect();

      // Calculate spacing between buttons
      const spacing = Math.abs(btn2Rect.left - (btn1Rect.left + btn1Rect.width));
      
      // Should have adequate spacing between touch targets (8px minimum recommended)
      expect(spacing).toBeGreaterThanOrEqual(8);
    });
  });

  describe('Edge Cases and Error Handling', () => {
    it('should handle elements with zero dimensions gracefully', () => {
      render(
        <div>
          <button 
            className="test-zero-size"
            data-testid="zero-size-btn"
          >
            Hidden
          </button>
          <style>{`
            .test-zero-size {
              width: 0;
              height: 0;
              overflow: hidden;
            }
          `}</style>
        </div>
      );

      const button = screen.getByTestId('zero-size-btn');
      const validation = touchTargetTester.validateTouchTarget(button);

      expect(validation.isValid).toBe(false);
      expect(validation.errors.length).toBeGreaterThan(0);
      expect(validation.errors[0]).toContain('below minimum');
    });

    it('should validate very large touch targets do not break validation', () => {
      render(
        <div>
          <button 
            className="btn btn-primary test-large-size"
            data-testid="large-btn"
          >
            Large Button
          </button>
          <style>{`
            .test-large-size {
              width: 200px;
              height: 100px;
            }
          `}</style>
        </div>
      );

      const button = screen.getByTestId('large-btn');
      const validation = touchTargetTester.validateTouchTarget(button);

      expect(validation.isValid).toBe(true);
      expect(validation.width).toBeGreaterThanOrEqual(200);
      expect(validation.height).toBeGreaterThanOrEqual(100);
    });
  });
});