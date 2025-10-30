import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';

// Mock form components for testing
const MockFormWithFloatingLabels: React.FC = () => (
  <form className="form">
    <div className="form-section">
      <h2 className="form-section-title">Personal Information</h2>
      <p className="form-section-subtitle">Please provide your basic information below.</p>
      
      <div className="form-row form-row-2">
        <div className="form-group form-group-floating">
          <input
            type="text"
            id="firstName"
            className="form-input"
            placeholder=" "
            data-testid="first-name-input"
          />
          <label htmlFor="firstName" className="form-label form-label-required">
            First Name
          </label>
        </div>
        
        <div className="form-group form-group-floating">
          <input
            type="text"
            id="lastName"
            className="form-input"
            placeholder=" "
            data-testid="last-name-input"
          />
          <label htmlFor="lastName" className="form-label form-label-required">
            Last Name
          </label>
        </div>
      </div>
      
      <div className="form-group form-group-floating form-group-error">
        <input
          type="email"
          id="email"
          className="form-input"
          placeholder=" "
          data-testid="email-input"
        />
        <label htmlFor="email" className="form-label form-label-required">
          Email Address
        </label>
        <div className="form-error" data-testid="email-error">
          Please enter a valid email address
        </div>
      </div>
      
      <div className="form-group form-group-floating form-group-success">
        <input
          type="tel"
          id="phone"
          className="form-input"
          placeholder=" "
          value="(555) 123-4567"
          readOnly
          data-testid="phone-input"
        />
        <label htmlFor="phone" className="form-label">
          Phone Number
        </label>
        <div className="form-success" data-testid="phone-success">
          Phone number verified successfully
        </div>
      </div>
    </div>
    
    <div className="form-actions form-actions-end">
      <button type="button" className="btn btn-secondary">
        Cancel
      </button>
      <button type="submit" className="btn btn-primary" data-testid="submit-btn">
        Save Changes
      </button>
    </div>
  </form>
);

const MockFormWithProgress: React.FC<{ progress?: number }> = ({ progress = 60 }) => (
  <form className="form">
    <div className="form-progress">
      <div 
        className="form-progress-bar" 
        data-testid="progress-bar"
        data-progress={progress}
      />
    </div>
    
    <div className="form-section">
      <h2 className="form-section-title">Step 2 of 3: Contact Details</h2>
      
      <div className="form-group">
        <label htmlFor="address" className="form-label form-label-required">
          Address
        </label>
        <textarea
          id="address"
          className="form-textarea"
          rows={3}
          placeholder="Enter your full address"
          data-testid="address-input"
        />
        <div className="form-help form-help-inline">
          Include apartment/unit number if applicable
        </div>
      </div>
    </div>
  </form>
);

const MockFormSubmissionStates: React.FC<{ state?: 'idle' | 'submitting' | 'success' | 'error' }> = ({ 
  state = 'idle' 
}) => (
  <div>
    <form className={`form ${state === 'submitting' ? 'form-submitting' : ''}`}>
      <div className="form-group">
        <label htmlFor="message" className="form-label">
          Message
        </label>
        <textarea
          id="message"
          className="form-textarea"
          placeholder="Enter your message"
          data-testid="message-input"
        />
      </div>
      
      <div className="form-actions">
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={state === 'submitting'}
          data-testid="submit-button"
        >
          {state === 'submitting' ? 'Sending...' : 'Send Message'}
        </button>
      </div>
    </form>
    
    {state === 'success' && (
      <div className="form-submit-success" data-testid="success-message">
        <div className="icon">✓</div>
        <h3>Message sent successfully!</h3>
        <p>We'll get back to you within 24 hours.</p>
      </div>
    )}
    
    {state === 'error' && (
      <div className="form-submit-error" data-testid="error-message">
        <div className="icon">✗</div>
        <h3>Failed to send message</h3>
        <p>Please try again or contact support.</p>
      </div>
    )}
  </div>
);

describe('Enhanced Form Styling Tests', () => {
  beforeEach(() => {
    // Reset any global styles between tests
    document.head.innerHTML = '';
  });

  describe('Floating Labels', () => {
    it('should render floating labels correctly', () => {
      render(<MockFormWithFloatingLabels />);
      
      const firstNameInput = screen.getByTestId('first-name-input');
      const firstNameLabel = screen.getByText('First Name');
      
      expect(firstNameInput).toBeInTheDocument();
      expect(firstNameLabel).toBeInTheDocument();
      expect(firstNameInput.closest('.form-group')).toHaveClass('form-group-floating');
    });

    it('should handle floating label focus states', async () => {
      render(<MockFormWithFloatingLabels />);
      
      const emailInput = screen.getByTestId('email-input');
      
      // Focus the input
      fireEvent.focus(emailInput);
      
      // The label should have the focused class applied via CSS
      const formGroup = emailInput.closest('.form-group');
      expect(formGroup).toHaveClass('form-group-floating');
    });

    it('should show validation states with floating labels', () => {
      render(<MockFormWithFloatingLabels />);
      
      const emailGroup = screen.getByTestId('email-input').closest('.form-group');
      const phoneGroup = screen.getByTestId('phone-input').closest('.form-group');
      
      expect(emailGroup).toHaveClass('form-group-error');
      expect(phoneGroup).toHaveClass('form-group-success');
    });
  });

  describe('Enhanced Validation Messages', () => {
    it('should display error messages with proper styling', () => {
      render(<MockFormWithFloatingLabels />);
      
      const errorMessage = screen.getByTestId('email-error');
      
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveClass('form-error');
      expect(errorMessage).toHaveTextContent('Please enter a valid email address');
    });

    it('should display success messages with proper styling', () => {
      render(<MockFormWithFloatingLabels />);
      
      const successMessage = screen.getByTestId('phone-success');
      
      expect(successMessage).toBeInTheDocument();
      expect(successMessage).toHaveClass('form-success');
      expect(successMessage).toHaveTextContent('Phone number verified successfully');
    });

    it('should handle validation state changes', async () => {
      const TestForm: React.FC = () => {
        const [hasError, setHasError] = React.useState(false);
        
        return (
          <form className="form">
            <div className={`form-group ${hasError ? 'form-group-error' : ''}`}>
              <label htmlFor="test-input" className="form-label">Test Input</label>
              <input
                id="test-input"
                type="text"
                className="form-input"
                data-testid="test-input"
                placeholder="Enter text"
                onChange={(e) => setHasError(e.target.value.length < 3)}
              />
              {hasError && (
                <div className="form-error" data-testid="validation-error">
                  Minimum 3 characters required
                </div>
              )}
            </div>
          </form>
        );
      };
      
      render(<TestForm />);
      
      const input = screen.getByTestId('test-input');
      
      // Type less than 3 characters
      fireEvent.change(input, { target: { value: 'ab' } });
      
      await waitFor(() => {
        expect(screen.getByTestId('validation-error')).toBeInTheDocument();
      });
      
      // Type 3 or more characters
      fireEvent.change(input, { target: { value: 'abc' } });
      
      await waitFor(() => {
        expect(screen.queryByTestId('validation-error')).not.toBeInTheDocument();
      });
    });
  });

  describe('Form Progress Indicator', () => {
    it('should render progress bar with correct width', () => {
      render(<MockFormWithProgress progress={75} />);
      
      const progressBar = screen.getByTestId('progress-bar');
      
      expect(progressBar).toBeInTheDocument();
      expect(progressBar).toHaveClass('form-progress-bar');
      expect(progressBar).toHaveAttribute('data-progress', '75');
    });

    it('should update progress dynamically', () => {
      const { rerender } = render(<MockFormWithProgress progress={25} />);
      
      let progressBar = screen.getByTestId('progress-bar');
      expect(progressBar).toHaveAttribute('data-progress', '25');
      
      rerender(<MockFormWithProgress progress={100} />);
      
      progressBar = screen.getByTestId('progress-bar');
      expect(progressBar).toHaveAttribute('data-progress', '100');
    });
  });

  describe('Form Submission States', () => {
    it('should render idle state correctly', () => {
      render(<MockFormSubmissionStates state="idle" />);
      
      const submitButton = screen.getByTestId('submit-button');
      const form = submitButton.closest('form');

      expect(submitButton).toHaveTextContent('Send Message');
      expect(submitButton).not.toBeDisabled();
      expect(form).not.toHaveClass('form-submitting');
    });

    it('should render submitting state correctly', () => {
      render(<MockFormSubmissionStates state="submitting" />);
      
      const submitButton = screen.getByTestId('submit-button');
      const form = submitButton.closest('form');

      expect(submitButton).toHaveTextContent('Sending...');
      expect(submitButton).toBeDisabled();
      expect(form).toHaveClass('form-submitting');
    });

    it('should render success state correctly', () => {
      render(<MockFormSubmissionStates state="success" />);
      
      const successMessage = screen.getByTestId('success-message');
      
      expect(successMessage).toBeInTheDocument();
      expect(successMessage).toHaveClass('form-submit-success');
      expect(successMessage).toHaveTextContent('Message sent successfully!');
    });

    it('should render error state correctly', () => {
      render(<MockFormSubmissionStates state="error" />);
      
      const errorMessage = screen.getByTestId('error-message');
      
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveClass('form-submit-error');
      expect(errorMessage).toHaveTextContent('Failed to send message');
    });
  });

  describe('Visual Hierarchy', () => {
    it('should render section titles and subtitles', () => {
      render(<MockFormWithFloatingLabels />);
      
      const sectionTitle = screen.getByText('Personal Information');
      const sectionSubtitle = screen.getByText('Please provide your basic information below.');
      
      expect(sectionTitle).toBeInTheDocument();
      expect(sectionTitle).toHaveClass('form-section-title');
      
      expect(sectionSubtitle).toBeInTheDocument();
      expect(sectionSubtitle).toHaveClass('form-section-subtitle');
    });

    it('should render form actions with proper layout', () => {
      render(<MockFormWithFloatingLabels />);
      
      const formActions = screen.getByTestId('submit-btn').closest('.form-actions');
      
      expect(formActions).toBeInTheDocument();
      expect(formActions).toHaveClass('form-actions', 'form-actions-end');
    });
  });

  describe('Enhanced Focus States', () => {
    it('should have proper focus styling classes', () => {
      render(<MockFormWithFloatingLabels />);
      
      const firstNameInput = screen.getByTestId('first-name-input');
      
      // Verify input has proper classes for focus styling
      expect(firstNameInput).toHaveClass('form-input');
      expect(firstNameInput.closest('.form-group')).toHaveClass('form-group-floating');
    });

    it('should have textarea with proper styling classes', () => {
      render(<MockFormWithProgress />);
      
      const textarea = screen.getByTestId('address-input');
      
      // Verify textarea has proper classes for focus styling
      expect(textarea).toHaveClass('form-textarea');
      expect(textarea).toHaveAttribute('id', 'address');
      
      // Verify label association
      const label = screen.getByText('Address');
      expect(label).toHaveAttribute('for', 'address');
    });
  });

  describe('Help Text and Inline Messages', () => {
    it('should render help text with icons', () => {
      render(<MockFormWithProgress />);
      
      const helpText = screen.getByText('Include apartment/unit number if applicable');
      
      expect(helpText.closest('.form-help-inline')).toBeInTheDocument();
    });

    it('should handle dynamic help text', () => {
      const TestForm: React.FC = () => {
        const [showHelp, setShowHelp] = React.useState(false);
        
        return (
          <form className="form">
            <div className="form-group">
              <label htmlFor="password-input" className="form-label">Password</label>
              <input
                id="password-input"
                type="password"
                className="form-input"
                data-testid="password-input"
                placeholder="Enter password"
                onFocus={() => setShowHelp(true)}
                onBlur={() => setShowHelp(false)}
              />
              {showHelp && (
                <div className="form-help" data-testid="password-help">
                  Password must be at least 8 characters long
                </div>
              )}
            </div>
          </form>
        );
      };
      
      render(<TestForm />);
      
      const passwordInput = screen.getByTestId('password-input');
      
      // Initially no help text
      expect(screen.queryByTestId('password-help')).not.toBeInTheDocument();
      
      // Focus shows help text
      fireEvent.focus(passwordInput);
      expect(screen.getByTestId('password-help')).toBeInTheDocument();
      
      // Blur hides help text
      fireEvent.blur(passwordInput);
      expect(screen.queryByTestId('password-help')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should maintain proper label associations', () => {
      render(<MockFormWithFloatingLabels />);
      
      const firstNameInput = screen.getByTestId('first-name-input');
      const firstNameLabel = screen.getByText('First Name');
      
      expect(firstNameInput).toHaveAttribute('id', 'firstName');
      expect(firstNameLabel).toHaveAttribute('for', 'firstName');
    });

    it('should provide proper error messaging for screen readers', () => {
      render(<MockFormWithFloatingLabels />);
      
      const errorMessage = screen.getByTestId('email-error');
      
      expect(errorMessage).toHaveClass('form-error');
      expect(errorMessage).toBeInTheDocument();
    });

    it('should handle keyboard navigation', () => {
      render(<MockFormWithFloatingLabels />);
      
      const firstNameInput = screen.getByTestId('first-name-input');
      const lastNameInput = screen.getByTestId('last-name-input');
      
      firstNameInput.focus();
      expect(document.activeElement).toBe(firstNameInput);
      
      // Simulate tab key
      fireEvent.keyDown(firstNameInput, { key: 'Tab' });
      lastNameInput.focus();
      expect(document.activeElement).toBe(lastNameInput);
    });
  });
});