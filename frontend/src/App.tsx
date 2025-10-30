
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

  const renderNavigation = () => {
    const navItems = [
      { key: 'trimesters', label: 'Trimesters', mode: 'trimesters' as ViewMode },
      { key: 'apartments', label: 'Apartments', mode: 'apartments' as ViewMode },
    ];

    return (
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">
                  Water Cost Allocation
                </h1>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {navItems.map(item => (
                  <button
                    key={item.key}
                    onClick={() => navigate({ mode: item.mode })}
                    className={`${
                      viewState.mode === item.mode
                        ? 'border-blue-500 text-gray-900'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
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
          className="text-blue-600 hover:text-blue-800"
        >
          Trimesters
        </button>
      );
    }

    if (viewState.selectedTrimester) {
      breadcrumbs.push(' / ');
      breadcrumbs.push(
        <span key="current-trimester" className="text-gray-500">
          {viewState.selectedTrimester.year} {viewState.selectedTrimester.trimester_code}
        </span>
      );
    }

    if (viewState.mode === 'apartment-form') {
      breadcrumbs.push(' / ');
      breadcrumbs.push(
        <span key="apartment-form" className="text-gray-500">
          {viewState.editingApartment ? 'Edit Apartment' : 'New Apartment'}
        </span>
      );
    }

    if (viewState.mode === 'meter-readings' || viewState.mode === 'meter-reading-form') {
      breadcrumbs.push(' / ');
      breadcrumbs.push(
        <span key="meter-readings" className="text-gray-500">
          Meter Readings
        </span>
      );
    }

    if (breadcrumbs.length === 0) return null;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="text-sm text-gray-600">
          {breadcrumbs}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderNavigation()}
      {renderBreadcrumb()}
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;