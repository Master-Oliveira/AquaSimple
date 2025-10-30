import React from 'react';

/* ===== LOADING SPINNER COMPONENTS ===== */

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'spinner' | 'dots' | 'bars';
  className?: string;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  variant = 'spinner',
  className = '',
  color = 'primary'
}) => {
  const sizeClass = size !== 'md' ? `loading-spinner--${size}` : '';
  const colorClass = color !== 'primary' ? `loading-spinner--${color}` : '';
  
  if (variant === 'spinner') {
    return (
      <div 
        className={`loading-spinner ${sizeClass} ${colorClass} ${className}`}
        role="progressbar"
        aria-label="Loading"
      />
    );
  }
  
  return (
    <div 
      className={`loading-spinner--${variant} ${sizeClass} ${colorClass} ${className}`}
      role="progressbar"
      aria-label="Loading"
    />
  );
};

/* ===== PROGRESS INDICATOR COMPONENTS ===== */

export interface ProgressIndicatorProps {
  value?: number; // 0-100, undefined for indeterminate
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showLabel?: boolean;
  label?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  value,
  size = 'md',
  className = '',
  showLabel = false,
  label
}) => {
  const sizeClass = size !== 'md' ? `progress-indicator--${size}` : '';
  const isIndeterminate = value === undefined;
  
  return (
    <div className={`progress-indicator ${sizeClass} ${isIndeterminate ? 'progress-indicator--indeterminate' : ''} ${className}`}>
      <div 
        className="progress-indicator__bar"
        style={!isIndeterminate ? { width: `${Math.max(0, Math.min(100, value || 0))}%` } : undefined}
        role="progressbar"
        aria-valuenow={!isIndeterminate && value !== undefined ? value : undefined}
        aria-valuemin={!isIndeterminate ? 0 : undefined}
        aria-valuemax={!isIndeterminate ? 100 : undefined}
        aria-label={label || 'Loading progress'}
      />
      {showLabel && (
        <div className="progress-indicator__label">
          {label || (!isIndeterminate ? `${value}%` : 'Loading...')}
        </div>
      )}
    </div>
  );
};

/* ===== PROGRESS STEPS COMPONENT ===== */

export interface ProgressStepsProps {
  steps: Array<{
    label: string;
    status: 'pending' | 'active' | 'completed';
  }>;
  className?: string;
}

export const ProgressSteps: React.FC<ProgressStepsProps> = ({
  steps,
  className = ''
}) => {
  return (
    <div className={`progress-steps ${className}`}>
      {steps.map((step, index) => (
        <div
          key={index}
          className={`progress-step ${step.status === 'active' ? 'progress-step--active' : ''} ${step.status === 'completed' ? 'progress-step--completed' : ''}`}
          title={step.label}
          role="progressbar"
          aria-label={step.label}
          aria-valuenow={step.status === 'completed' ? 100 : step.status === 'active' ? 50 : 0}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      ))}
    </div>
  );
};

/* ===== SKELETON SCREEN COMPONENTS ===== */

export interface SkeletonProps {
  variant?: 'text' | 'title' | 'button' | 'input' | 'avatar' | 'card' | 'image' | 'table-row';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  className?: string;
  animation?: 'shimmer' | 'pulse' | 'none';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  size = 'md',
  width,
  height,
  className = '',
  animation = 'shimmer'
}) => {
  const variantClass = variant !== 'text' ? `skeleton--${variant}` : 'skeleton--text';
  const sizeClass = size !== 'md' ? `skeleton--${variant}-${size}` : '';
  const animationClass = animation === 'pulse' ? 'skeleton--pulse' : '';
  
  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;
  
  return (
    <div 
      className={`skeleton ${variantClass} ${sizeClass} ${animationClass} ${className}`}
      style={Object.keys(style).length > 0 ? style : undefined}
      aria-label="Loading content"
      role="progressbar"
    />
  );
};

/* ===== LOADING OVERLAY COMPONENTS ===== */

export interface LoadingOverlayProps {
  isVisible: boolean;
  variant?: 'light' | 'dark';
  fullScreen?: boolean;
  children?: React.ReactNode;
  message?: string;
  spinner?: React.ReactNode;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  isVisible,
  variant = 'light',
  fullScreen = false,
  children,
  message = 'Loading...',
  spinner
}) => {
  if (!isVisible) return null;
  
  const overlayClass = `loading-overlay ${variant === 'dark' ? 'loading-overlay--dark' : ''} ${fullScreen ? 'loading-overlay--full' : ''}`;
  
  return (
    <div className={overlayClass} role="status" aria-label={message}>
      <div className="loading-overlay__content">
        {spinner || <LoadingSpinner size="lg" />}
        {message && <p className="loading-overlay__message">{message}</p>}
        {children}
      </div>
    </div>
  );
};

/* ===== CONTEXT-AWARE LOADING COMPONENTS ===== */

export interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export const TableSkeleton: React.FC<TableSkeletonProps> = ({
  rows = 5,
  columns = 4,
  className = ''
}) => {
  return (
    <div className={`table-skeleton ${className}`} role="progressbar" aria-label="Loading table data">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="table-skeleton__row">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <div key={colIndex} className="table-skeleton__cell" />
          ))}
        </div>
      ))}
    </div>
  );
};

export interface FormSkeletonProps {
  fields?: number;
  className?: string;
}

export const FormSkeleton: React.FC<FormSkeletonProps> = ({
  fields = 4,
  className = ''
}) => {
  return (
    <div className={`form-skeleton ${className}`} role="progressbar" aria-label="Loading form">
      {Array.from({ length: fields }).map((_, index) => (
        <div key={index} className="form-skeleton__field">
          <div className="form-skeleton__label" />
          <div className="form-skeleton__input" />
        </div>
      ))}
    </div>
  );
};

export interface CardSkeletonProps {
  withAvatar?: boolean;
  lines?: number;
  className?: string;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = ({
  withAvatar = true,
  lines = 3,
  className = ''
}) => {
  return (
    <div className={`card-skeleton ${className}`} role="progressbar" aria-label="Loading card content">
      <div className="card-skeleton__header">
        {withAvatar && <div className="card-skeleton__avatar" />}
        <div className="card-skeleton__title" />
      </div>
      <div className="card-skeleton__content">
        {Array.from({ length: lines }).map((_, index) => (
          <div key={index} className="card-skeleton__line" />
        ))}
      </div>
    </div>
  );
};

/* ===== LOADING BUTTON COMPONENT ===== */

export interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading: boolean;
  loadingText?: string;
  children: React.ReactNode;
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  isLoading,
  loadingText,
  children,
  disabled,
  className = '',
  ...props
}) => {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`${className} ${isLoading ? 'btn--loading' : ''}`}
      aria-label={isLoading ? (loadingText || 'Loading...') : undefined}
    >
      {isLoading ? (loadingText || children) : children}
    </button>
  );
};

/* ===== LOADING PAGE COMPONENT ===== */

export interface LoadingPageProps {
  message?: string;
  spinner?: React.ReactNode;
  className?: string;
}

export const LoadingPage: React.FC<LoadingPageProps> = ({
  message = 'Loading...',
  spinner,
  className = ''
}) => {
  return (
    <div className={`loading-page ${className}`} role="status" aria-label={message}>
      {spinner || <LoadingSpinner size="xl" />}
      <h2 className="loading-page__title">{message}</h2>
      <p className="loading-page__message">
        Please wait while we load your content...
      </p>
    </div>
  );
};

/* ===== INLINE LOADING COMPONENT ===== */

export interface InlineLoadingProps {
  message?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const InlineLoading: React.FC<InlineLoadingProps> = ({
  message = 'Loading...',
  size = 'sm',
  className = ''
}) => {
  return (
    <div className={`loading-inline ${className}`} role="status" aria-label={message}>
      <LoadingSpinner size={size} />
      <span>{message}</span>
    </div>
  );
};

/* ===== LOADING SECTION COMPONENT ===== */

export interface LoadingSectionProps {
  title?: string;
  message?: string;
  spinner?: React.ReactNode;
  className?: string;
}

export const LoadingSection: React.FC<LoadingSectionProps> = ({
  title = 'Loading',
  message = 'Please wait...',
  spinner,
  className = ''
}) => {
  return (
    <div className={`loading-section ${className}`} role="status" aria-label={title}>
      <div className="loading-section__content">
        {spinner || <LoadingSpinner size="lg" />}
        <h3 className="loading-section__title">{title}</h3>
        <p className="loading-section__message">{message}</p>
      </div>
    </div>
  );
};