import React from 'react';

const ResponsiveTest: React.FC = () => {
  return (
    <div className="container py-6">
      <h1 className="mb-6">Responsive Design System Test</h1>
      
      {/* Button Tests */}
      <section className="mb-8">
        <h2 className="mb-4">Button Components</h2>
        <div className="flex gap-3 flex-wrap">
          <button className="btn btn-primary">Primary Button</button>
          <button className="btn btn-secondary">Secondary Button</button>
          <button className="btn btn-success">Success Button</button>
          <button className="btn btn-danger">Danger Button</button>
          <button className="btn btn-outline">Outline Button</button>
          <button className="btn btn-ghost">Ghost Button</button>
        </div>
        
        <div className="flex gap-3 flex-wrap mt-4">
          <button className="btn btn-primary btn-sm">Small</button>
          <button className="btn btn-primary">Medium</button>
          <button className="btn btn-primary btn-lg">Large</button>
          <button className="btn btn-primary btn-xl">Extra Large</button>
        </div>
      </section>

      {/* Card Tests */}
      <section className="mb-8">
        <h2 className="mb-4">Card Components</h2>
        <div className="grid grid-tablet-2 grid-desktop-3 gap-4">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Basic Card</h3>
              <p className="card-subtitle">Simple card example</p>
            </div>
            <div className="card-body">
              <p className="card-text">
                This is a basic card with header, body, and some content.
              </p>
            </div>
          </div>
          
          <div className="card card-elevated">
            <div className="card-body">
              <div className="card-icon">
                📊
              </div>
              <h3 className="card-title">Elevated Card</h3>
              <p className="card-text">
                Card with elevated shadow styling.
              </p>
            </div>
          </div>
          
          <div className="card">
            <div className="card-body">
              <div className="card-stats">
                <span className="card-stats-value">1,234</span>
                <span className="card-stats-label">Total Items</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Tests */}
      <section className="mb-8">
        <h2 className="mb-4">Form Components</h2>
        <div className="grid grid-tablet-2 gap-6">
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Sample Form</h3>
            </div>
            <div className="card-body">
              <form className="form">
                <div className="form-group">
                  <label className="form-label form-label-required">Name</label>
                  <input className="form-input" type="text" placeholder="Enter your name" />
                </div>
                
                <div className="form-group">
                  <label className="form-label form-label-optional">Email</label>
                  <input className="form-input" type="email" placeholder="Enter your email" />
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="category-select">Category</label>
                  <select id="category-select" className="form-select" title="Select a category">
                    <option>Select category</option>
                    <option>Option 1</option>
                    <option>Option 2</option>
                    <option>Option 3</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea className="form-textarea" placeholder="Enter description"></textarea>
                </div>
                
                <div className="form-check-group">
                  <div className="form-check-item">
                    <input className="form-checkbox" type="checkbox" id="agree" />
                    <label htmlFor="agree">I agree to the terms</label>
                  </div>
                </div>
                
                <div className="flex gap-3 justify-end mt-6">
                  <button type="button" className="btn btn-secondary">Cancel</button>
                  <button type="submit" className="btn btn-primary">Submit</button>
                </div>
              </form>
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Form States</h3>
            </div>
            <div className="card-body">
              <div className="form">
                <div className="form-group form-group-success">
                  <label className="form-label" htmlFor="success-input">Success State</label>
                  <input id="success-input" className="form-input" type="text" defaultValue="Valid input" />
                  <div className="form-success">✓ This field is valid</div>
                </div>
                
                <div className="form-group form-group-error">
                  <label className="form-label" htmlFor="error-input">Error State</label>
                  <input id="error-input" className="form-input" type="text" defaultValue="Invalid input" />
                  <div className="form-error">⚠ This field has an error</div>
                </div>
                
                <div className="form-group">
                  <label className="form-label" htmlFor="disabled-input">Disabled State</label>
                  <input id="disabled-input" className="form-input" type="text" disabled defaultValue="Disabled input" />
                  <div className="form-help">This field is disabled</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Table Test */}
      <section className="mb-8">
        <h2 className="mb-4">Table Component</h2>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Sample Data Table</h3>
          </div>
          <div className="table-container">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th className="table-header-sortable">Name</th>
                  <th className="table-header-sortable">Email</th>
                  <th className="table-cell-center">Status</th>
                  <th className="table-cell-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="table-cell-avatar">
                      <div className="table-cell-avatar-placeholder">
                        JD
                      </div>
                      John Doe
                    </div>
                  </td>
                  <td>john@example.com</td>
                  <td className="table-cell-center">
                    <span className="table-cell-status table-cell-status-success">Active</span>
                  </td>
                  <td className="table-cell-actions">
                    <button className="btn btn-ghost btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm">Delete</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="table-cell-avatar">
                      <div className="table-cell-avatar-placeholder">
                        JS
                      </div>
                      Jane Smith
                    </div>
                  </td>
                  <td>jane@example.com</td>
                  <td className="table-cell-center">
                    <span className="table-cell-status table-cell-status-warning">Pending</span>
                  </td>
                  <td className="table-cell-actions">
                    <button className="btn btn-ghost btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm">Delete</button>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="table-cell-avatar">
                      <div className="table-cell-avatar-placeholder">
                        BJ
                      </div>
                      Bob Johnson
                    </div>
                  </td>
                  <td>bob@example.com</td>
                  <td className="table-cell-center">
                    <span className="table-cell-status table-cell-status-danger">Inactive</span>
                  </td>
                  <td className="table-cell-actions">
                    <button className="btn btn-ghost btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Responsive Grid Test */}
      <section className="mb-8">
        <h2 className="mb-4">Responsive Grid System</h2>
        <div className="grid grid-tablet-2 grid-desktop-4 gap-4">
          <div className="card card-compact">
            <div className="card-body text-center">
              <h4>Column 1</h4>
              <p className="text-sm text-gray-600">Mobile: 1 col<br/>Tablet: 2 cols<br/>Desktop: 4 cols</p>
            </div>
          </div>
          <div className="card card-compact">
            <div className="card-body text-center">
              <h4>Column 2</h4>
              <p className="text-sm text-gray-600">Responsive<br/>breakpoints</p>
            </div>
          </div>
          <div className="card card-compact">
            <div className="card-body text-center">
              <h4>Column 3</h4>
              <p className="text-sm text-gray-600">Mobile-first<br/>approach</p>
            </div>
          </div>
          <div className="card card-compact">
            <div className="card-body text-center">
              <h4>Column 4</h4>
              <p className="text-sm text-gray-600">CSS Grid<br/>based</p>
            </div>
          </div>
        </div>
      </section>

      {/* Utility Classes Test */}
      <section className="mb-8">
        <h2 className="mb-4">Utility Classes</h2>
        <div className="card">
          <div className="card-body">
            <div className="mb-4">
              <h4 className="text-primary font-semibold">Primary colored heading</h4>
              <p className="text-gray-600">Gray colored paragraph text</p>
              <p className="text-sm text-gray-500">Small gray text</p>
            </div>
            
            <div className="flex gap-3 items-center mb-4">
              <span className="text-success font-bold">✓ Success</span>
              <span className="text-warning font-bold">⚠ Warning</span>
              <span className="text-danger font-bold">✗ Error</span>
            </div>
            
            <div className="p-4 mobile-only card-notification card-notification-info">
              <p className="text-center font-semibold">📱 Mobile Only Content</p>
            </div>
            
            <div className="p-4 tablet-only card-notification card-notification-success">
              <p className="text-center font-semibold">💻 Tablet Only Content</p>
            </div>
            
            <div className="p-4 desktop-only card-notification card-notification-warning">
              <p className="text-center font-semibold">🖥️ Desktop Only Content</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResponsiveTest;