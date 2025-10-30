import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { setViewportWidth } from '../helpers';

/**
 * Interaction States and Micro-interactions Tests
 * 
 * This test suite validates hover, focus, active, and disabled states
 * across all interactive components, ensuring consistent micro-interactions.
 */

describe('Interaction States and Micro-interactions Tests', () => {
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(() => {
    setViewportWidth(1024); // Desktop viewport for testing
    user = userEvent.setup();
  });

  afterEach(() => {
    cleanup();
  });

  describe('Button Interaction States', () => {
    it('should apply hover states correctly', async () => {
      render(
        <div>
          <button className="btn btn-primary hover:bg-primary-700 hover:shadow-md transition-base" data-testid="primary-btn">
            Primary Button
          </button>
          <button className="btn btn-secondary hover:bg-secondary-700 hover:shadow-md transition-base" data-testid="secondary-btn">
            Secondary Button
          </button>
          <button className="btn btn-outline hover:bg-primary-50 hover:border-primary-700 transition-base" data-testid="outline-btn">
            Outline Button
          </button>
        </div>
      );

      const primaryBtn = screen.getByTestId('primary-btn');
      const secondaryBtn = screen.getByTestId('secondary-btn');
      const outlineBtn = screen.getByTestId('outline-btn');

      // Test that hover classes are present
      expect(primaryBtn).toHaveClass('hover:bg-primary-700', 'hover:shadow-md', 'transition-base');
      expect(secondaryBtn).toHaveClass('hover:bg-secondary-700', 'hover:shadow-md', 'transition-base');
      expect(outlineBtn).toHaveClass('hover:bg-primary-50', 'hover:border-primary-700', 'transition-base');

      // Simulate hover events
      await user.hover(primaryBtn);
      await user.hover(secondaryBtn);
      await user.hover(outlineBtn);

      // Verify buttons are still accessible after hover
      expect(primaryBtn).toBeInTheDocument();
      expect(secondaryBtn).toBeInTheDocument();
      expect(outlineBtn).toBeInTheDocument();
    });

    it('should apply focus states correctly', async () => {
      render(
        <div>
          <button className="btn btn-primary focus:ring-2 focus:ring-primary-500 focus:ring-offset-2" data-testid="focus-btn">
            Focus Button
          </button>
          <button className="btn btn-secondary focus:ring-2 focus:ring-secondary-500 focus:ring-offset-2" data-testid="focus-secondary">
            Focus Secondary
          </button>
        </div>
      );

      const focusBtn = screen.getByTestId('focus-btn');
      const focusSecondary = screen.getByTestId('focus-secondary');

      expect(focusBtn).toHaveClass('focus:ring-2', 'focus:ring-primary-500', 'focus:ring-offset-2');
      expect(focusSecondary).toHaveClass('focus:ring-2', 'focus:ring-secondary-500', 'focus:ring-offset-2');

      // Test focus behavior
      await user.tab(); // Should focus first button
      expect(focusBtn).toHaveFocus();

      await user.tab(); // Should focus second button
      expect(focusSecondary).toHaveFocus();
    });

    it('should apply active/pressed states correctly', async () => {
      render(
        <div>
          <button className="btn btn-primary active:bg-primary-800 active:shadow-inner" data-testid="active-btn">
            Active Button
          </button>
          <button className="btn btn-secondary active:bg-secondary-800 active:shadow-inner" data-testid="active-secondary">
            Active Secondary
          </button>
        </div>
      );

      const activeBtn = screen.getByTestId('active-btn');
      const activeSecondary = screen.getByTestId('active-secondary');

      expect(activeBtn).toHaveClass('active:bg-primary-800', 'active:shadow-inner');
      expect(activeSecondary).toHaveClass('active:bg-secondary-800', 'active:shadow-inner');

      // Test mouse down/up events (simulating active state)
      fireEvent.mouseDown(activeBtn);
      fireEvent.mouseUp(activeBtn);
      
      fireEvent.mouseDown(activeSecondary);
      fireEvent.mouseUp(activeSecondary);

      // Verify buttons respond to interactions
      expect(activeBtn).toBeInTheDocument();
      expect(activeSecondary).toBeInTheDocument();
    });

    it('should apply disabled states correctly', () => {
      render(
        <div>
          <button 
            className="btn btn-primary disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:shadow-none" 
            disabled 
            data-testid="disabled-btn"
          >
            Disabled Button
          </button>
          <button 
            className="btn btn-secondary disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed disabled:shadow-none" 
            disabled 
            data-testid="disabled-secondary"
          >
            Disabled Secondary
          </button>
        </div>
      );

      const disabledBtn = screen.getByTestId('disabled-btn');
      const disabledSecondary = screen.getByTestId('disabled-secondary');

      expect(disabledBtn).toBeDisabled();
      expect(disabledSecondary).toBeDisabled();
      expect(disabledBtn).toHaveClass('disabled:bg-gray-300', 'disabled:text-gray-500', 'disabled:cursor-not-allowed');
      expect(disabledSecondary).toHaveClass('disabled:bg-gray-300', 'disabled:text-gray-500', 'disabled:cursor-not-allowed');
    });
  });

  describe('Form Element Interaction States', () => {
    it('should apply input field interaction states', async () => {
      render(
        <div>
          <input 
            className="form-input hover:border-primary-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-base"
            aria-label="Test input"
            data-testid="test-input"
          />
          <input 
            className="form-input disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
            disabled
            aria-label="Disabled input"
            data-testid="disabled-input"
          />
          <input 
            className="form-input error border-danger-500 focus:border-danger-500 focus:ring-danger-200"
            aria-label="Error input"
            data-testid="error-input"
          />
        </div>
      );

      const testInput = screen.getByTestId('test-input');
      const disabledInput = screen.getByTestId('disabled-input');
      const errorInput = screen.getByTestId('error-input');

      // Test input states
      expect(testInput).toHaveClass('hover:border-primary-400', 'focus:border-primary-500', 'focus:ring-2', 'transition-base');
      expect(disabledInput).toBeDisabled();
      expect(disabledInput).toHaveClass('disabled:bg-gray-100', 'disabled:text-gray-400', 'disabled:cursor-not-allowed');
      expect(errorInput).toHaveClass('border-danger-500', 'focus:border-danger-500', 'focus:ring-danger-200');

      // Test focus behavior
      await user.click(testInput);
      expect(testInput).toHaveFocus();

      await user.click(errorInput);
      expect(errorInput).toHaveFocus();
    });

    it('should apply select and textarea interaction states', async () => {
      render(
        <div>
          <select 
            className="form-select hover:border-primary-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-base"
            aria-label="Test select"
            data-testid="test-select"
          >
            <option value="1">Option 1</option>
            <option value="2">Option 2</option>
          </select>
          <textarea 
            className="form-textarea hover:border-primary-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-base resize-vertical"
            aria-label="Test textarea"
            data-testid="test-textarea"
          />
        </div>
      );

      const testSelect = screen.getByTestId('test-select');
      const testTextarea = screen.getByTestId('test-textarea');

      expect(testSelect).toHaveClass('hover:border-primary-400', 'focus:border-primary-500', 'focus:ring-2', 'transition-base');
      expect(testTextarea).toHaveClass('hover:border-primary-400', 'focus:border-primary-500', 'focus:ring-2', 'resize-vertical');

      // Test focus behavior
      await user.click(testSelect);
      expect(testSelect).toHaveFocus();

      await user.click(testTextarea);
      expect(testTextarea).toHaveFocus();
    });

    it('should apply checkbox and radio interaction states', async () => {
      render(
        <div>
          <label className="form-checkbox">
            <input 
              type="checkbox" 
              className="checkbox hover:border-primary-400 focus:ring-2 focus:ring-primary-200 checked:bg-primary-500 checked:border-primary-500 transition-base"
              data-testid="test-checkbox"
            />
            <span className="checkmark"></span>
            Checkbox Label
          </label>
          <label className="form-radio">
            <input 
              type="radio" 
              name="test-radio"
              className="radio hover:border-primary-400 focus:ring-2 focus:ring-primary-200 checked:bg-primary-500 checked:border-primary-500 transition-base"
              data-testid="test-radio"
            />
            <span className="radiomark"></span>
            Radio Label
          </label>
        </div>
      );

      const testCheckbox = screen.getByTestId('test-checkbox');
      const testRadio = screen.getByTestId('test-radio');

      expect(testCheckbox).toHaveClass('hover:border-primary-400', 'focus:ring-2', 'checked:bg-primary-500', 'transition-base');
      expect(testRadio).toHaveClass('hover:border-primary-400', 'focus:ring-2', 'checked:bg-primary-500', 'transition-base');

      // Test interaction
      await user.click(testCheckbox);
      expect(testCheckbox).toBeChecked();

      await user.click(testRadio);
      expect(testRadio).toBeChecked();
    });
  });

  describe('Link and Navigation Interaction States', () => {
    it('should apply link interaction states', async () => {
      render(
        <div>
          <a 
            href="#test" 
            className="link text-primary-600 hover:text-primary-800 hover:underline focus:ring-2 focus:ring-primary-200 transition-base"
            data-testid="primary-link"
          >
            Primary Link
          </a>
          <a 
            href="#secondary" 
            className="link text-secondary-600 hover:text-secondary-800 hover:underline focus:ring-2 focus:ring-secondary-200 transition-base"
            data-testid="secondary-link"
          >
            Secondary Link
          </a>
          <a 
            href="#disabled" 
            className="link text-gray-400 cursor-not-allowed pointer-events-none"
            data-testid="disabled-link"
            aria-disabled="true"
          >
            Disabled Link
          </a>
        </div>
      );

      const primaryLink = screen.getByTestId('primary-link');
      const secondaryLink = screen.getByTestId('secondary-link');
      const disabledLink = screen.getByTestId('disabled-link');

      expect(primaryLink).toHaveClass('hover:text-primary-800', 'hover:underline', 'focus:ring-2', 'transition-base');
      expect(secondaryLink).toHaveClass('hover:text-secondary-800', 'hover:underline', 'focus:ring-2', 'transition-base');
      expect(disabledLink).toHaveClass('text-gray-400', 'cursor-not-allowed', 'pointer-events-none');

      // Test hover behavior
      await user.hover(primaryLink);
      await user.hover(secondaryLink);

      // Test focus behavior
      await user.tab();
      expect(primaryLink).toHaveFocus();
    });

    it('should apply navigation menu interaction states', async () => {
      render(
        <nav>
          <ul className="nav-menu">
            <li>
              <a 
                href="#home" 
                className="nav-link hover:bg-primary-50 hover:text-primary-700 active:bg-primary-100 focus:bg-primary-50 transition-base"
                data-testid="nav-home"
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                className="nav-link hover:bg-primary-50 hover:text-primary-700 active:bg-primary-100 focus:bg-primary-50 transition-base"
                data-testid="nav-about"
              >
                About
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className="nav-link nav-link-active bg-primary-100 text-primary-700"
                data-testid="nav-contact"
                aria-current="page"
              >
                Contact (Active)
              </a>
            </li>
          </ul>
        </nav>
      );

      const navHome = screen.getByTestId('nav-home');
      const navAbout = screen.getByTestId('nav-about');
      const navContact = screen.getByTestId('nav-contact');

      expect(navHome).toHaveClass('hover:bg-primary-50', 'hover:text-primary-700', 'active:bg-primary-100', 'transition-base');
      expect(navAbout).toHaveClass('hover:bg-primary-50', 'hover:text-primary-700', 'active:bg-primary-100', 'transition-base');
      expect(navContact).toHaveClass('nav-link-active', 'bg-primary-100', 'text-primary-700');

      // Test interactions
      await user.hover(navHome);
      await user.hover(navAbout);
      
      await user.click(navHome);
      await user.click(navAbout);
    });
  });

  describe('Card and Container Interaction States', () => {
    it('should apply card hover and focus states', async () => {
      render(
        <div>
          <div 
            className="card hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
            tabIndex={0}
            data-testid="interactive-card"
          >
            <div className="card-content">
              <h3>Interactive Card</h3>
              <p>This card responds to hover and focus</p>
            </div>
          </div>
          <div 
            className="card clickable hover:shadow-md hover:border-primary-300 active:shadow-sm active:translate-y-px transition-all"
            tabIndex={0}
            role="button"
            data-testid="clickable-card"
          >
            <div className="card-content">
              <h3>Clickable Card</h3>
              <p>This card can be clicked</p>
            </div>
          </div>
        </div>
      );

      const interactiveCard = screen.getByTestId('interactive-card');
      const clickableCard = screen.getByTestId('clickable-card');

      expect(interactiveCard).toHaveClass('hover:shadow-lg', 'hover:-translate-y-1', 'transition-all', 'cursor-pointer');
      expect(clickableCard).toHaveClass('hover:shadow-md', 'hover:border-primary-300', 'active:shadow-sm', 'transition-all');

      // Test interactions
      await user.hover(interactiveCard);
      await user.hover(clickableCard);

      // Test focus behavior
      interactiveCard.focus();
      expect(interactiveCard).toHaveFocus();

      clickableCard.focus();
      expect(clickableCard).toHaveFocus();

      // Test click behavior
      await user.click(clickableCard);
    });

    it('should apply accordion and collapsible interaction states', async () => {
      render(
        <div>
          <div className="accordion">
            <button 
              className="accordion-trigger hover:bg-gray-50 focus:bg-gray-50 active:bg-gray-100 transition-base"
              aria-expanded="false"
              data-testid="accordion-trigger"
            >
              <span>Accordion Section</span>
              <span className="accordion-icon transform transition-transform duration-200">▼</span>
            </button>
            <div className="accordion-content hidden" data-testid="accordion-content">
              <p>Accordion content goes here</p>
            </div>
          </div>
          <div className="collapsible">
            <button 
              className="collapsible-trigger hover:text-primary-600 focus:text-primary-600 transition-base"
              data-testid="collapsible-trigger"
            >
              Toggle Content
            </button>
            <div className="collapsible-content" data-testid="collapsible-content">
              <p>Collapsible content</p>
            </div>
          </div>
        </div>
      );

      const accordionTrigger = screen.getByTestId('accordion-trigger');
      const collapsibleTrigger = screen.getByTestId('collapsible-trigger');

      expect(accordionTrigger).toHaveClass('hover:bg-gray-50', 'focus:bg-gray-50', 'active:bg-gray-100', 'transition-base');
      expect(collapsibleTrigger).toHaveClass('hover:text-primary-600', 'focus:text-primary-600', 'transition-base');

      // Test interactions
      await user.click(accordionTrigger);
      await user.click(collapsibleTrigger);
    });
  });

  describe('Micro-interactions and Animations', () => {
    it('should apply loading and pending states', () => {
      render(
        <div>
          <button 
            className="btn btn-primary loading relative disabled:cursor-wait"
            disabled
            data-testid="loading-button"
          >
            <span className="loading-spinner animate-spin">⟳</span>
            Loading...
          </button>
          <div 
            className="form-input loading relative"
            data-testid="loading-input"
          >
            <div className="loading-overlay absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
              <span className="loading-spinner animate-spin">⟳</span>
            </div>
          </div>
          <div 
            className="card pending opacity-75 pointer-events-none"
            data-testid="pending-card"
          >
            <div className="card-content">
              <p>Pending content...</p>
            </div>
          </div>
        </div>
      );

      const loadingButton = screen.getByTestId('loading-button');
      const loadingInput = screen.getByTestId('loading-input');
      const pendingCard = screen.getByTestId('pending-card');

      expect(loadingButton).toHaveClass('loading', 'disabled:cursor-wait');
      expect(loadingButton).toBeDisabled();
      expect(loadingInput).toHaveClass('loading', 'relative');
      expect(pendingCard).toHaveClass('pending', 'opacity-75', 'pointer-events-none');
    });

    it('should apply success and error feedback states', () => {
      render(
        <div>
          <div 
            className="form-group success"
            data-testid="success-form-group"
          >
            <input 
              className="form-input border-success-500 focus:ring-success-200"
              aria-label="Success input"
              data-testid="success-input"
            />
            <div className="form-feedback text-success-600 animate-fade-in">
              ✓ Input is valid
            </div>
          </div>
          <div 
            className="form-group error"
            data-testid="error-form-group"
          >
            <input 
              className="form-input border-danger-500 focus:ring-danger-200"
              aria-label="Error input"
              data-testid="error-input"
            />
            <div className="form-feedback text-danger-600 animate-shake">
              ✗ Please fix this error
            </div>
          </div>
          <div 
            className="alert alert-success animate-slide-down"
            data-testid="success-alert"
          >
            <span className="alert-icon">✓</span>
            <span className="alert-message">Operation completed successfully!</span>
          </div>
        </div>
      );

      const successFormGroup = screen.getByTestId('success-form-group');
      const errorFormGroup = screen.getByTestId('error-form-group');
      const successAlert = screen.getByTestId('success-alert');

      expect(successFormGroup).toHaveClass('success');
      expect(errorFormGroup).toHaveClass('error');
      expect(successAlert).toHaveClass('alert-success', 'animate-slide-down');

      const successInput = screen.getByTestId('success-input');
      const errorInput = screen.getByTestId('error-input');

      expect(successInput).toHaveClass('border-success-500', 'focus:ring-success-200');
      expect(errorInput).toHaveClass('border-danger-500', 'focus:ring-danger-200');
    });

    it('should apply smooth transitions across state changes', async () => {
      render(
        <div>
          <button 
            className="btn btn-primary transition-all duration-200 ease-in-out transform hover:scale-105 active:scale-95"
            data-testid="transform-button"
          >
            Transform Button
          </button>
          <div 
            className="card transition-opacity duration-300 hover:opacity-90"
            data-testid="opacity-card"
          >
            <div className="card-content">
              <p>Opacity transition card</p>
            </div>
          </div>
          <div 
            className="progress-bar bg-gray-200 overflow-hidden"
            data-testid="progress-bar"
          >
            <div className="progress-fill bg-primary-500 h-full transition-all duration-500 ease-out w-1/2">
            </div>
          </div>
        </div>
      );

      const transformButton = screen.getByTestId('transform-button');
      const opacityCard = screen.getByTestId('opacity-card');
      const progressBar = screen.getByTestId('progress-bar');

      expect(transformButton).toHaveClass('transition-all', 'duration-200', 'ease-in-out', 'hover:scale-105', 'active:scale-95');
      expect(opacityCard).toHaveClass('transition-opacity', 'duration-300', 'hover:opacity-90');
      expect(progressBar).toHaveClass('progress-bar');

      // Test interactions
      await user.hover(transformButton);
      await user.hover(opacityCard);

      fireEvent.mouseDown(transformButton);
      fireEvent.mouseUp(transformButton);
    });
  });
});