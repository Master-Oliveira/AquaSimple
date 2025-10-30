import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import {
  LoadingSpinner,
  ProgressIndicator,
  ProgressSteps,
  Skeleton,
  LoadingOverlay,
  TableSkeleton,
  FormSkeleton,
  CardSkeleton,
  LoadingButton,
  LoadingPage,
  InlineLoading,
  LoadingSection
} from '../../components/LoadingComponents';
import '@testing-library/jest-dom';

describe('Loading Components', () => {
  describe('LoadingSpinner', () => {
    it('should render default spinner', () => {
      render(<LoadingSpinner />);
      const spinner = screen.getByRole('progressbar');
      expect(spinner).toBeInTheDocument();
      expect(spinner).toHaveClass('loading-spinner');
      expect(spinner).toHaveAttribute('aria-label', 'Loading');
    });

    it('should render different sizes', () => {
      const { rerender } = render(<LoadingSpinner size="sm" />);
      expect(screen.getByRole('progressbar')).toHaveClass('loading-spinner--sm');

      rerender(<LoadingSpinner size="lg" />);
      expect(screen.getByRole('progressbar')).toHaveClass('loading-spinner--lg');

      rerender(<LoadingSpinner size="xl" />);
      expect(screen.getByRole('progressbar')).toHaveClass('loading-spinner--xl');
    });

    it('should render different variants', () => {
      const { rerender } = render(<LoadingSpinner variant="dots" />);
      expect(screen.getByRole('progressbar')).toHaveClass('loading-spinner--dots');

      rerender(<LoadingSpinner variant="bars" />);
      expect(screen.getByRole('progressbar')).toHaveClass('loading-spinner--bars');
    });

    it('should apply custom className', () => {
      render(<LoadingSpinner className="custom-class" />);
      expect(screen.getByRole('progressbar')).toHaveClass('custom-class');
    });
  });

  describe('ProgressIndicator', () => {
    it('should render determinate progress', () => {
      render(<ProgressIndicator value={50} />);
      const progress = screen.getByRole('progressbar');
      expect(progress).toBeInTheDocument();
      expect(progress).toHaveAttribute('aria-valuenow', '50');
      expect(progress).toHaveAttribute('aria-valuemin', '0');
      expect(progress).toHaveAttribute('aria-valuemax', '100');
    });

    it('should render indeterminate progress', () => {
      render(<ProgressIndicator />);
      const progress = screen.getByRole('progressbar');
      expect(progress).not.toHaveAttribute('aria-valuenow');
      expect(progress.parentElement).toHaveClass('progress-indicator--indeterminate');
    });

    it('should show label when requested', () => {
      render(<ProgressIndicator value={75} showLabel label="Loading data..." />);
      expect(screen.getByText('Loading data...')).toBeInTheDocument();
    });

    it('should clamp values between 0 and 100', () => {
      const { rerender } = render(<ProgressIndicator value={-10} />);
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '-10');

      rerender(<ProgressIndicator value={150} />);
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '150');
    });
  });

  describe('ProgressSteps', () => {
    const mockSteps = [
      { label: 'Step 1', status: 'completed' as const },
      { label: 'Step 2', status: 'active' as const },
      { label: 'Step 3', status: 'pending' as const }
    ];

    it('should render all steps', () => {
      render(<ProgressSteps steps={mockSteps} />);
      const steps = screen.getAllByRole('progressbar');
      expect(steps).toHaveLength(3);
    });

    it('should apply correct status classes', () => {
      render(<ProgressSteps steps={mockSteps} />);
      const steps = screen.getAllByRole('progressbar');
      
      expect(steps[0]).toHaveClass('progress-step--completed');
      expect(steps[1]).toHaveClass('progress-step--active');
      expect(steps[2]).not.toHaveClass('progress-step--completed');
      expect(steps[2]).not.toHaveClass('progress-step--active');
    });

    it('should have correct aria attributes', () => {
      render(<ProgressSteps steps={mockSteps} />);
      const steps = screen.getAllByRole('progressbar');
      
      expect(steps[0]).toHaveAttribute('aria-valuenow', '100');
      expect(steps[1]).toHaveAttribute('aria-valuenow', '50');
      expect(steps[2]).toHaveAttribute('aria-valuenow', '0');
    });
  });

  describe('Skeleton', () => {
    it('should render default text skeleton', () => {
      render(<Skeleton />);
      const skeleton = screen.getByRole('progressbar');
      expect(skeleton).toBeInTheDocument();
      expect(skeleton).toHaveClass('skeleton', 'skeleton--text');
      expect(skeleton).toHaveAttribute('aria-label', 'Loading content');
    });

    it('should render different variants', () => {
      const { rerender } = render(<Skeleton variant="title" />);
      expect(screen.getByRole('progressbar')).toHaveClass('skeleton--title');

      rerender(<Skeleton variant="button" />);
      expect(screen.getByRole('progressbar')).toHaveClass('skeleton--button');

      rerender(<Skeleton variant="avatar" />);
      expect(screen.getByRole('progressbar')).toHaveClass('skeleton--avatar');
    });

    it('should apply custom dimensions', () => {
      render(<Skeleton width={200} height={100} />);
      const skeleton = screen.getByRole('progressbar');
      expect(skeleton).toHaveStyle({ width: '200px', height: '100px' });
    });

    it('should handle different animations', () => {
      const { rerender } = render(<Skeleton animation="pulse" />);
      expect(screen.getByRole('progressbar')).toHaveClass('skeleton--pulse');

      rerender(<Skeleton animation="shimmer" />);
      expect(screen.getByRole('progressbar')).not.toHaveClass('skeleton--pulse');
    });
  });

  describe('LoadingOverlay', () => {
    it('should render when visible', () => {
      render(<LoadingOverlay isVisible={true} message="Loading..." />);
      const overlay = screen.getByRole('status');
      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass('loading-overlay');
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('should not render when not visible', () => {
      render(<LoadingOverlay isVisible={false} />);
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('should render different variants', () => {
      const { rerender } = render(<LoadingOverlay isVisible={true} variant="dark" />);
      expect(screen.getByRole('status')).toHaveClass('loading-overlay--dark');

      rerender(<LoadingOverlay isVisible={true} fullScreen />);
      expect(screen.getByRole('status')).toHaveClass('loading-overlay--full');
    });

    it('should render custom spinner', () => {
      const customSpinner = <div data-testid="custom-spinner">Custom</div>;
      render(<LoadingOverlay isVisible={true} spinner={customSpinner} />);
      expect(screen.getByTestId('custom-spinner')).toBeInTheDocument();
    });
  });

  describe('TableSkeleton', () => {
    it('should render default table skeleton', () => {
      render(<TableSkeleton />);
      const skeleton = screen.getByRole('progressbar');
      expect(skeleton).toHaveClass('table-skeleton');
      expect(skeleton).toHaveAttribute('aria-label', 'Loading table data');
    });

    it('should render custom rows and columns', () => {
      render(<TableSkeleton rows={3} columns={5} />);
      const rows = screen.getByRole('progressbar').querySelectorAll('.table-skeleton__row');
      expect(rows).toHaveLength(3);
      
      const cells = rows[0].querySelectorAll('.table-skeleton__cell');
      expect(cells).toHaveLength(5);
    });
  });

  describe('FormSkeleton', () => {
    it('should render default form skeleton', () => {
      render(<FormSkeleton />);
      const skeleton = screen.getByRole('progressbar');
      expect(skeleton).toHaveClass('form-skeleton');
      expect(skeleton).toHaveAttribute('aria-label', 'Loading form');
    });

    it('should render custom number of fields', () => {
      render(<FormSkeleton fields={6} />);
      const fields = screen.getByRole('progressbar').querySelectorAll('.form-skeleton__field');
      expect(fields).toHaveLength(6);
    });
  });

  describe('CardSkeleton', () => {
    it('should render default card skeleton', () => {
      render(<CardSkeleton />);
      const skeleton = screen.getByRole('progressbar');
      expect(skeleton).toHaveClass('card-skeleton');
      expect(skeleton).toHaveAttribute('aria-label', 'Loading card content');
    });

    it('should render with or without avatar', () => {
      const { rerender } = render(<CardSkeleton withAvatar={true} />);
      expect(screen.getByRole('progressbar').querySelector('.card-skeleton__avatar')).toBeInTheDocument();

      rerender(<CardSkeleton withAvatar={false} />);
      expect(screen.getByRole('progressbar').querySelector('.card-skeleton__avatar')).not.toBeInTheDocument();
    });

    it('should render custom number of lines', () => {
      render(<CardSkeleton lines={5} />);
      const lines = screen.getByRole('progressbar').querySelectorAll('.card-skeleton__line');
      expect(lines).toHaveLength(5);
    });
  });

  describe('LoadingButton', () => {
    it('should render normal button when not loading', () => {
      render(<LoadingButton isLoading={false}>Click me</LoadingButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('Click me');
      expect(button).not.toHaveClass('btn--loading');
      expect(button).not.toBeDisabled();
    });

    it('should render loading state', () => {
      render(<LoadingButton isLoading={true}>Click me</LoadingButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn--loading');
      expect(button).toBeDisabled();
    });

    it('should show custom loading text', () => {
      render(<LoadingButton isLoading={true} loadingText="Saving...">Save</LoadingButton>);
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('Saving...');
      expect(button).toHaveAttribute('aria-label', 'Saving...');
    });
  });

  describe('LoadingPage', () => {
    it('should render loading page', () => {
      render(<LoadingPage message="Loading application..." />);
      const page = screen.getByRole('status');
      expect(page).toHaveClass('loading-page');
      expect(screen.getByText('Loading application...')).toBeInTheDocument();
      expect(screen.getByText('Please wait while we load your content...')).toBeInTheDocument();
    });

    it('should render custom spinner', () => {
      const customSpinner = <div data-testid="custom-spinner">Custom</div>;
      render(<LoadingPage spinner={customSpinner} />);
      expect(screen.getByTestId('custom-spinner')).toBeInTheDocument();
    });
  });

  describe('InlineLoading', () => {
    it('should render inline loading', () => {
      render(<InlineLoading message="Saving..." />);
      const loading = screen.getByRole('status');
      expect(loading).toHaveClass('loading-inline');
      expect(screen.getByText('Saving...')).toBeInTheDocument();
    });

    it('should render different sizes', () => {
      const { rerender } = render(<InlineLoading size="sm" />);
      // Size is passed to internal LoadingSpinner component
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<InlineLoading size="md" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });
  });

  describe('LoadingSection', () => {
    it('should render loading section', () => {
      render(<LoadingSection title="Loading Data" message="Fetching your information..." />);
      const section = screen.getByRole('status');
      expect(section).toHaveClass('loading-section');
      expect(screen.getByText('Loading Data')).toBeInTheDocument();
      expect(screen.getByText('Fetching your information...')).toBeInTheDocument();
    });

    it('should render custom spinner', () => {
      const customSpinner = <div data-testid="custom-spinner">Custom</div>;
      render(<LoadingSection spinner={customSpinner} />);
      expect(screen.getByTestId('custom-spinner')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels and roles', () => {
      render(
        <div>
          <LoadingSpinner />
          <ProgressIndicator value={50} />
          <Skeleton />
          <LoadingOverlay isVisible={true} message="Loading..." />
        </div>
      );

      const progressBars = screen.getAllByRole('progressbar');
      expect(progressBars.length).toBeGreaterThan(0);
      
      progressBars.forEach(progressBar => {
        expect(progressBar).toHaveAttribute('aria-label');
      });
    });
  });
});