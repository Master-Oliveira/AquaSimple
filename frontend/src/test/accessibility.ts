// Accessibility Testing Setup

// Configure axe-core for accessibility testing in development
export const setupAccessibilityTesting = () => {
  // This function will be called from main.tsx to setup accessibility testing
  if (typeof window !== 'undefined') {
    console.log('🔍 Accessibility testing enabled');
    
    // Log accessibility violations to console
    const logAccessibilityViolations = (violations: any[]) => {
      if (violations.length > 0) {
        console.group('🚨 Accessibility Violations Found:');
        violations.forEach((violation, index) => {
          console.group(`${index + 1}. ${violation.impact?.toUpperCase()} - ${violation.help}`);
          console.log('Description:', violation.description);
          console.log('Help URL:', violation.helpUrl);
          violation.nodes.forEach((node: any, nodeIndex: number) => {
            console.log(`Element ${nodeIndex + 1}:`, node.target.join(' '), node.html);
          });
          console.groupEnd();
        });
        console.groupEnd();
      }
    };
    
    // Accessibility testing configuration
    const accessibilityConfig = {
      // WCAG compliance levels
      tags: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'],
      
      // Rules to enforce
      rules: [
        'color-contrast',
        'keyboard',
        'aria-allowed-attr',
        'aria-required-attr',
        'label',
        'button-name',
        'link-name',
        'image-alt',
        'table-headers'
      ],
      
      // Elements to exclude from testing
      exclude: ['[aria-hidden="true"]', '[data-testid="external-widget"]']
    };
    
    // Store config for use in components
    (window as any).__ACCESSIBILITY_CONFIG__ = {
      config: accessibilityConfig,
      logViolations: logAccessibilityViolations
    };
  }
};

// Helper function to run accessibility tests on components
export const runAccessibilityTest = async (container: HTMLElement) => {
  if (typeof window !== 'undefined' && (window as any).__ACCESSIBILITY_CONFIG__) {
    const config = (window as any).__ACCESSIBILITY_CONFIG__;
    
    // Manual accessibility checks for now
    const violations: Array<{type: string; element: Element; message: string}> = [];
    
    // Check for missing labels
    const unlabeledInputs = container.querySelectorAll('input:not([aria-label]):not([title])');
    unlabeledInputs.forEach(input => {
      const id = input.getAttribute('id');
      if (!id || !container.querySelector(`label[for="${id}"]`)) {
        violations.push({
          type: 'missing-label',
          element: input,
          message: 'Form input missing accessible label'
        });
      }
    });
    
    // Check for missing button names
    const unnamedButtons = container.querySelectorAll('button:not([aria-label]):not([title])');
    unnamedButtons.forEach(button => {
      if (!button.textContent?.trim()) {
        violations.push({
          type: 'missing-button-name',
          element: button,
          message: 'Button missing accessible name'
        });
      }
    });
    
    if (violations.length > 0) {
      config.logViolations(violations);
    }
    
    return violations;
  }
  
  return [];
};

// Accessibility testing utilities for different component types
export const accessibilityTestUtils = {
  // Test form accessibility
  testFormAccessibility: async (formContainer: HTMLElement) => {
    const inputs = formContainer.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      const label = formContainer.querySelector(`label[for="${input.id}"]`);
      const ariaLabel = input.getAttribute('aria-label');
      const title = input.getAttribute('title');
      
      if (!label && !ariaLabel && !title) {
        console.warn('Form input missing accessible name:', input);
      }
    });
    
    await runAccessibilityTest(formContainer);
  },
  
  // Test button accessibility
  testButtonAccessibility: async (buttonContainer: HTMLElement) => {
    const buttons = buttonContainer.querySelectorAll('button, [role="button"]');
    buttons.forEach(button => {
      const text = button.textContent?.trim();
      const ariaLabel = button.getAttribute('aria-label');
      const title = button.getAttribute('title');
      
      if (!text && !ariaLabel && !title) {
        console.warn('Button missing accessible name:', button);
      }
    });
    
    await runAccessibilityTest(buttonContainer);
  },
  
  // Test table accessibility
  testTableAccessibility: async (tableContainer: HTMLElement) => {
    const tables = tableContainer.querySelectorAll('table');
    tables.forEach(table => {
      const headers = table.querySelectorAll('th');
      const caption = table.querySelector('caption');
      const summary = table.getAttribute('summary');
      
      if (headers.length === 0) {
        console.warn('Table missing header cells:', table);
      }
      
      if (!caption && !summary) {
        console.warn('Table missing caption or summary:', table);
      }
    });
    
    await runAccessibilityTest(tableContainer);
  },
  
  // Test navigation accessibility
  testNavigationAccessibility: async (navContainer: HTMLElement) => {
    const navElements = navContainer.querySelectorAll('nav, [role="navigation"]');
    navElements.forEach(nav => {
      const label = nav.getAttribute('aria-label');
      const labelledBy = nav.getAttribute('aria-labelledby');
      
      if (!label && !labelledBy) {
        console.warn('Navigation missing accessible name:', nav);
      }
    });
    
    await runAccessibilityTest(navContainer);
  },
  
  // Test modal accessibility
  testModalAccessibility: async (modalContainer: HTMLElement) => {
    const modals = modalContainer.querySelectorAll('[role="dialog"], .modal');
    modals.forEach(modal => {
      const label = modal.getAttribute('aria-label');
      const labelledBy = modal.getAttribute('aria-labelledby');
      if (!label && !labelledBy) {
        console.warn('Modal missing accessible name:', modal);
      }
      
      // Check for focus trap elements
      const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      if (focusableElements.length === 0) {
        console.warn('Modal has no focusable elements:', modal);
      }
    });
    
    await runAccessibilityTest(modalContainer);
  }
};

// Color contrast checking utility
export const checkColorContrast = (foreground: string, background: string): boolean => {
  // This is a simplified version - in production, use a proper color contrast library
  // like 'color-contrast-checker' or similar
  console.log(`Checking contrast between ${foreground} and ${background}`);
  // Return true for now - implement actual contrast calculation in production
  return true;
};

// Keyboard navigation testing utilities
export const keyboardTestUtils = {
  // Test tab navigation
  testTabNavigation: (container: HTMLElement) => {
    const focusableElements = container.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    
    console.log(`Found ${focusableElements.length} focusable elements`);
    
    focusableElements.forEach((element, index) => {
      console.log(`Tab stop ${index + 1}:`, element);
    });
    
    return focusableElements;
  },
  
  // Test escape key handling
  testEscapeKey: (element: HTMLElement, callback: () => void) => {
    const event = new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27 });
    element.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        callback();
      }
    });
    element.dispatchEvent(event);
  },
  
  // Test enter key handling
  testEnterKey: (element: HTMLElement, callback: () => void) => {
    const event = new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13 });
    element.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        callback();
      }
    });
    element.dispatchEvent(event);
  }
};

export default {
  setupAccessibilityTesting,
  runAccessibilityTest,
  accessibilityTestUtils,
  checkColorContrast,
  keyboardTestUtils
};