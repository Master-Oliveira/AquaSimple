import React, { useState, useEffect } from 'react';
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
} from '../components/LoadingComponents';

/**
 * Demo component showcasing all loading states and skeleton screens
 * This demonstrates the comprehensive loading system implemented for T039
 */
export const LoadingStatesDemo: React.FC = () => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  
  // Simulate progress updates
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 10));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { label: 'Setup', status: 'completed' as const },
    { label: 'Processing', status: 'active' as const },
    { label: 'Complete', status: 'pending' as const }
  ];

  const handleButtonClick = () => {
    setIsButtonLoading(true);
    setTimeout(() => setIsButtonLoading(false), 2000);
  };

  return (
    <div className="loading-demo" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Loading States & Skeleton Screens Demo</h1>
      <p>Comprehensive loading system showcasing modern UX patterns for data loading states.</p>

      {/* Loading Spinners */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Loading Spinners</h2>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <div>
            <h4>Default Spinner</h4>
            <LoadingSpinner />
          </div>
          <div>
            <h4>Small</h4>
            <LoadingSpinner size="sm" />
          </div>
          <div>
            <h4>Large</h4>
            <LoadingSpinner size="lg" />
          </div>
          <div>
            <h4>Extra Large</h4>
            <LoadingSpinner size="xl" />
          </div>
          <div>
            <h4>Dots Variant</h4>
            <LoadingSpinner variant="dots" />
          </div>
          <div>
            <h4>Bars Variant</h4>
            <LoadingSpinner variant="bars" />
          </div>
        </div>
      </section>

      {/* Progress Indicators */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Progress Indicators</h2>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div>
            <h4>Determinate Progress</h4>
            <ProgressIndicator value={progress} showLabel />
          </div>
          <div>
            <h4>Indeterminate Progress</h4>
            <ProgressIndicator />
          </div>
          <div>
            <h4>Small Progress</h4>
            <ProgressIndicator value={75} size="sm" />
          </div>
          <div>
            <h4>Large Progress</h4>
            <ProgressIndicator value={45} size="lg" showLabel label="Uploading files..." />
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h4>Progress Steps</h4>
          <ProgressSteps steps={steps} />
        </div>
      </section>

      {/* Skeleton Screens */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Skeleton Screens</h2>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div>
            <h4>Text Skeletons</h4>
            <Skeleton variant="title" />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="60%" />
          </div>
          <div>
            <h4>UI Element Skeletons</h4>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <Skeleton variant="avatar" />
              <div style={{ flex: 1 }}>
                <Skeleton variant="text" />
                <Skeleton variant="text" width="70%" />
              </div>
            </div>
            <Skeleton variant="button" />
            <div style={{ marginTop: '1rem' }}>
              <Skeleton variant="input" />
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2rem', display: 'grid', gap: '2rem', gridTemplateColumns: '1fr 1fr 1fr' }}>
          <div>
            <h4>Table Skeleton</h4>
            <TableSkeleton rows={4} columns={3} />
          </div>
          <div>
            <h4>Form Skeleton</h4>
            <FormSkeleton fields={3} />
          </div>
          <div>
            <h4>Card Skeleton</h4>
            <CardSkeleton withAvatar={true} lines={3} />
          </div>
        </div>
      </section>

      {/* Loading Components */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Loading Components</h2>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div>
            <h4>Inline Loading</h4>
            <InlineLoading message="Saving changes..." />
            <div style={{ marginTop: '1rem' }}>
              <InlineLoading message="Processing..." size="sm" />
            </div>
          </div>
          <div>
            <h4>Loading Button</h4>
            <LoadingButton 
              isLoading={isButtonLoading} 
              loadingText="Saving..." 
              onClick={handleButtonClick}
              className="btn btn-primary"
            >
              Save Changes
            </LoadingButton>
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h4>Loading Section</h4>
          <LoadingSection 
            title="Loading User Data" 
            message="Please wait while we fetch your account information..." 
          />
        </div>
      </section>

      {/* Loading Overlay Demo */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Loading Overlay</h2>
        <div style={{ position: 'relative', minHeight: '200px', border: '2px dashed #ccc', borderRadius: '8px', padding: '2rem' }}>
          <h4>Content Area</h4>
          <p>This area demonstrates the loading overlay functionality.</p>
          <button 
            onClick={() => setShowOverlay(true)} 
            className="btn btn-secondary"
            style={{ marginRight: '1rem' }}
          >
            Show Light Overlay
          </button>
          <button 
            onClick={() => setShowOverlay(false)} 
            className="btn btn-outline"
          >
            Hide Overlay
          </button>
          
          <LoadingOverlay 
            isVisible={showOverlay} 
            message="Loading content..." 
            variant="light"
          />
        </div>
      </section>

      {/* Full Page Loading Demo */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Full Page Loading</h2>
        <div style={{ border: '2px dashed #ccc', borderRadius: '8px', minHeight: '300px' }}>
          <LoadingPage message="Loading Application" />
        </div>
      </section>

      {/* Animation Demonstrations */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>Skeleton Animations</h2>
        <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr 1fr' }}>
          <div>
            <h4>Shimmer Animation (Default)</h4>
            <Skeleton variant="text" />
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="60%" />
          </div>
          <div>
            <h4>Pulse Animation</h4>
            <Skeleton variant="text" animation="pulse" />
            <Skeleton variant="text" width="80%" animation="pulse" />
            <Skeleton variant="text" width="60%" animation="pulse" />
          </div>
        </div>
      </section>

      {/* Accessibility Notes */}
      <section style={{ marginBottom: '3rem', padding: '1.5rem', backgroundColor: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
        <h2>Accessibility Features</h2>
        <ul>
          <li><strong>ARIA Labels:</strong> All loading components include proper aria-label attributes</li>
          <li><strong>Screen Reader Support:</strong> Loading states are announced to screen readers</li>
          <li><strong>Reduced Motion:</strong> Animations respect prefers-reduced-motion settings</li>
          <li><strong>Semantic Roles:</strong> Proper use of progressbar and status roles</li>
          <li><strong>Focus Management:</strong> Loading buttons properly handle disabled states</li>
        </ul>
      </section>

      {/* Implementation Notes */}
      <section style={{ padding: '1.5rem', backgroundColor: '#e8f4f8', borderRadius: '8px', border: '1px solid #bee5eb' }}>
        <h2>Implementation Notes</h2>
        <ul>
          <li><strong>CSS-Only Animations:</strong> All animations use CSS for better performance</li>
          <li><strong>Customizable:</strong> Size, variant, and styling options for all components</li>
          <li><strong>Responsive:</strong> Loading states adapt to different screen sizes</li>
          <li><strong>Dark Theme Ready:</strong> Full support for dark mode themes</li>
          <li><strong>Performance Optimized:</strong> Minimal DOM impact and efficient animations</li>
        </ul>
      </section>
    </div>
  );
};

export default LoadingStatesDemo;