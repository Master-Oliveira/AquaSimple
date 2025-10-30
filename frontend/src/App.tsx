
import { useState } from 'react';
import { TrimesterRecord, Apartment, MeterReading } from './services/types';
import { 
  TrimesterList, 
  TrimesterForm, 
  ApartmentList, 
  ApartmentForm, 
  MeterReadingEntry
} from './components';

type ViewMode = 'trimesters' | 'apartments' | 'meter-readings' | 'trimester-form' | 'apartment-form' | 'meter-reading-form';

interface ViewState {
  mode: ViewMode;
  editingTrimester?: TrimesterRecord;
  editingApartment?: Apartment;
  editingMeterReading?: MeterReading;
  selectedTrimester?: TrimesterRecord;
  selectedApartment?: Apartment;
}

function App() {
  const [viewState, setViewState] = useState<ViewState>({
    mode: 'trimesters'
  });

  const navigate = (newState: Partial<ViewState>) => {
    setViewState(prev => ({ ...prev, ...newState }));
  };

  const renderContent = () => {
    switch (viewState.mode) {
      case 'trimesters':
        return (
          <TrimesterList
            onCreateTrimester={() => navigate({ mode: 'trimester-form' })}
            onEditTrimester={(trimester: TrimesterRecord) => navigate({ mode: 'trimester-form', editingTrimester: trimester })}
          />
        );

      case 'trimester-form':
        const trimesterFormProps = {
          onSuccess: () => navigate({ mode: 'trimesters' }),
          onCancel: () => navigate({ mode: 'trimesters' }),
          ...(viewState.editingTrimester ? { trimester: viewState.editingTrimester } : {})
        };
        return <TrimesterForm {...trimesterFormProps} />;

      case 'apartments':
        return (
          <ApartmentList
            onCreateNew={() => navigate({ mode: 'apartment-form' })}
            onEdit={(apartment: Apartment) => navigate({ mode: 'apartment-form', editingApartment: apartment })}
            onViewMeterReadings={(apartment: Apartment) => navigate({ mode: 'meter-readings', selectedApartment: apartment })}
          />
        );

      case 'apartment-form':
        const apartmentFormProps = {
          onSuccess: () => navigate({ mode: 'apartments' }),
          onCancel: () => navigate({ mode: 'apartments' }),
          ...(viewState.editingApartment ? { apartment: viewState.editingApartment } : {})
        };
        return <ApartmentForm {...apartmentFormProps} />;

      case 'meter-readings':
        if (!viewState.selectedTrimester) {
          return <div>Please select a trimester first</div>;
        }
        const meterReadingProps = {
          trimester: viewState.selectedTrimester,
          onSuccess: () => navigate({ mode: 'apartments' }),
          onCancel: () => navigate({ mode: 'apartments' }),
          ...(viewState.selectedApartment ? { apartment: viewState.selectedApartment } : {}),
          ...(viewState.editingMeterReading ? { meterReading: viewState.editingMeterReading } : {})
        };
        return <MeterReadingEntry {...meterReadingProps} />;

      case 'meter-reading-form':
        if (!viewState.selectedTrimester) {
          return <div>Please select a trimester first</div>;
        }
        const meterReadingFormProps = {
          trimester: viewState.selectedTrimester,
          onSuccess: () => navigate({ mode: 'meter-readings' }),
          onCancel: () => navigate({ mode: 'meter-readings' }),
          ...(viewState.selectedApartment ? { apartment: viewState.selectedApartment } : {}),
          ...(viewState.editingMeterReading ? { meterReading: viewState.editingMeterReading } : {})
        };
        return <MeterReadingEntry {...meterReadingFormProps} />;

      default:
        return <div>Unknown view mode</div>;
    }
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderNavigation = () => {
    const navItems = [
      { key: 'trimesters', label: 'Trimesters', mode: 'trimesters' as ViewMode },
      { key: 'apartments', label: 'Apartments', mode: 'apartments' as ViewMode },
    ];

    return (
      <nav className="nav-header">
        <div className="nav-container">
          <div className="nav-content">
            {/* Logo/Brand */}
            <div className="nav-brand">
              <h1 className="nav-title">
                <span className="mobile-only">Water Costs</span>
                <span className="tablet-up">Water Cost Allocation</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="nav-menu desktop-only">
              {navItems.map(item => (
                <button
                  key={item.key}
                  onClick={() => navigate({ mode: item.mode })}
                  className={`nav-link ${
                    viewState.mode === item.mode ? 'nav-link-active' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="nav-mobile-toggle mobile-only"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen ? "true" : "false"}
              aria-label="Toggle navigation menu"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger icon */}
              <div className="hamburger-icon">
                <span className={`hamburger-line ${mobileMenuOpen ? 'hamburger-line-1-open' : ''}`}></span>
                <span className={`hamburger-line ${mobileMenuOpen ? 'hamburger-line-2-open' : ''}`}></span>
                <span className={`hamburger-line ${mobileMenuOpen ? 'hamburger-line-3-open' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          <div className={`nav-mobile-menu mobile-only ${mobileMenuOpen ? 'nav-mobile-menu-open' : 'nav-mobile-menu-closed'}`}>
            <div className="nav-mobile-menu-content">
              {navItems.map(item => (
                <button
                  key={item.key}
                  onClick={() => {
                    navigate({ mode: item.mode });
                    setMobileMenuOpen(false);
                  }}
                  className={`nav-mobile-link ${
                    viewState.mode === item.mode ? 'nav-mobile-link-active' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    );
  };

  const renderBreadcrumb = () => {
    const breadcrumbs = [];

    if (viewState.mode === 'apartments' || viewState.mode === 'apartment-form') {
      breadcrumbs.push(
        <button
          key="trimesters"
          onClick={() => navigate({ mode: 'trimesters' })}
          className="text-primary hover:text-primary-dark transition-colors"
        >
          Trimesters
        </button>
      );
    }

    if (viewState.selectedTrimester) {
      breadcrumbs.push(' / ');
      breadcrumbs.push(
        <span key="current-trimester" className="text-content-tertiary">
          {viewState.selectedTrimester.year} {viewState.selectedTrimester.trimester_code}
        </span>
      );
    }

    if (viewState.mode === 'apartment-form') {
      breadcrumbs.push(' / ');
      breadcrumbs.push(
        <span key="apartment-form" className="text-content-tertiary">
          {viewState.editingApartment ? 'Edit Apartment' : 'New Apartment'}
        </span>
      );
    }

    if (viewState.mode === 'meter-readings' || viewState.mode === 'meter-reading-form') {
      breadcrumbs.push(' / ');
      breadcrumbs.push(
        <span key="meter-readings" className="text-content-tertiary">
          Meter Readings
        </span>
      );
    }

    if (breadcrumbs.length === 0) return null;

    return (
      <div className="container py-2">
        <div className="text-body-sm text-content-secondary">
          {breadcrumbs}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-surface">
      {renderNavigation()}
      {renderBreadcrumb()}
      
      <main className="container py-6">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;