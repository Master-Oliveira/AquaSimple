import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { DataTable, Column } from '../../components/DataTable';
import '@testing-library/jest-dom';

// Mock data for testing
interface TestUser {
  id: number;
  name: string;
  email: string;
  age: number;
  active: boolean;
  department: string;
  joinDate: string;
}

const mockUsers: TestUser[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, active: true, department: 'Engineering', joinDate: '2020-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25, active: false, department: 'Marketing', joinDate: '2021-03-20' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, active: true, department: 'Engineering', joinDate: '2019-06-10' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', age: 28, active: true, department: 'Sales', joinDate: '2022-09-05' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', age: 32, active: false, department: 'Marketing', joinDate: '2020-11-30' }
];

const defaultColumns: Column<TestUser>[] = [
  { id: 'name', header: 'Name', accessor: 'name', sortable: true, filterable: true },
  { id: 'email', header: 'Email', accessor: 'email', sortable: true, filterable: true },
  { id: 'age', header: 'Age', accessor: 'age', sortable: true, filterable: true, filterType: 'number', align: 'right' },
  { id: 'department', header: 'Department', accessor: 'department', sortable: true, filterable: true, filterType: 'select', filterOptions: [
    { value: 'Engineering', label: 'Engineering' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Sales', label: 'Sales' }
  ]},
  { id: 'active', header: 'Active', accessor: 'active', sortable: true, filterable: true, filterType: 'boolean', render: (value) => value ? 'Yes' : 'No' }
];

describe('DataTable Component', () => {
  describe('Basic Rendering', () => {
    it('should render table with data', () => {
      render(<DataTable columns={defaultColumns} data={mockUsers} />);
      
      expect(screen.getByRole('table')).toBeInTheDocument();
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('jane@example.com')).toBeInTheDocument();
      expect(screen.getByText('Engineering')).toBeInTheDocument();
    });

    it('should render empty state when no data', () => {
      render(<DataTable columns={defaultColumns} data={[]} />);
      
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });

    it('should render custom empty message', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={[]} 
          emptyMessage="No users found" 
        />
      );
      
      expect(screen.getByText('No users found')).toBeInTheDocument();
    });

    it('should apply table classes correctly', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          striped
          bordered
          hover
          compact
          className="custom-table"
        />
      );
      
      const table = screen.getByRole('table');
      expect(table).toHaveClass('table', 'table-striped', 'table-bordered', 'table-hover', 'table-compact', 'custom-table');
    });
  });

  describe('Loading State', () => {
    it('should render loading skeleton when loading', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          loading={true}
          loadingMessage="Loading users..."
        />
      );
      
      expect(screen.getByText('Loading users...')).toBeInTheDocument();
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });
  });

  describe('Sorting Functionality', () => {
    it('should render sortable headers', () => {
      render(<DataTable columns={defaultColumns} data={mockUsers} />);
      
      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
      expect(nameHeader).toHaveClass('table-header-sortable');
      expect(nameHeader).toHaveAttribute('aria-sort', 'none');
    });

    it('should handle column sorting', () => {
      const onSort = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          onSort={onSort}
        />
      );
      
      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
      fireEvent.click(nameHeader);
      
      expect(onSort).toHaveBeenCalledWith({ key: 'name', direction: 'asc' });
      expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
    });

    it('should handle keyboard sorting', () => {
      const onSort = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          onSort={onSort}
        />
      );
      
      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
      nameHeader.focus();
      fireEvent.keyDown(nameHeader, { key: 'Enter' });
      
      expect(onSort).toHaveBeenCalledWith({ key: 'name', direction: 'asc' });
    });

    it('should cycle through sort states', () => {
      const onSort = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          onSort={onSort}
        />
      );
      
      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
      
      // First click - ascending
      fireEvent.click(nameHeader);
      expect(onSort).toHaveBeenCalledWith({ key: 'name', direction: 'asc' });
      
      // Second click - descending
      fireEvent.click(nameHeader);
      expect(onSort).toHaveBeenCalledWith({ key: 'name', direction: 'desc' });
      
      // Third click - no sort
      fireEvent.click(nameHeader);
      expect(onSort).toHaveBeenCalledWith(null);
    });
  });

  describe('Filtering Functionality', () => {
    it('should render filter inputs when filterable is true', () => {
      render(<DataTable columns={defaultColumns} data={mockUsers} />);
      
      expect(screen.getByPlaceholderText('Filter Name...')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Filter Email...')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Filter Age...')).toBeInTheDocument();
    });

    it('should render select filters for specific filter types', () => {
      render(<DataTable columns={defaultColumns} data={mockUsers} />);
      
      const departmentFilter = screen.getByLabelText('Filter Department');
      expect(departmentFilter).toBeInstanceOf(HTMLSelectElement);
      
      const activeFilter = screen.getByLabelText('Filter Active');
      expect(activeFilter).toBeInstanceOf(HTMLSelectElement);
    });

    it('should handle text filtering', async () => {
      const onFilter = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          onFilter={onFilter}
        />
      );
      
      const nameFilter = screen.getByPlaceholderText('Filter Name...');
      fireEvent.change(nameFilter, { target: { value: 'John' } });
      
      expect(onFilter).toHaveBeenCalledWith({ name: 'John' });
    });

    it('should handle select filtering', () => {
      const onFilter = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          onFilter={onFilter}
        />
      );
      
      const departmentFilter = screen.getByLabelText('Filter Department');
      fireEvent.change(departmentFilter, { target: { value: 'Engineering' } });
      
      expect(onFilter).toHaveBeenCalledWith({ department: 'Engineering' });
    });

    it('should clear filters when empty value is set', () => {
      const onFilter = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          onFilter={onFilter}
        />
      );
      
      const nameFilter = screen.getByPlaceholderText('Filter Name...');
      fireEvent.change(nameFilter, { target: { value: 'John' } });
      expect(onFilter).toHaveBeenCalledWith({ name: 'John' });
      
      fireEvent.change(nameFilter, { target: { value: '' } });
      expect(onFilter).toHaveBeenCalledWith({});
    });
  });

  describe('Row Selection', () => {
    it('should render checkboxes when selectable is true', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          selectable
        />
      );
      
      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes).toHaveLength(mockUsers.length + 1); // +1 for select all
    });

    it('should handle single row selection', () => {
      const onRowSelect = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          selectable
          onRowSelect={onRowSelect}
        />
      );
      
      const firstRowCheckbox = screen.getAllByRole('checkbox')[1]; // Skip select all
      fireEvent.click(firstRowCheckbox);
      
      expect(onRowSelect).toHaveBeenCalledWith([mockUsers[0]]);
    });

    it('should handle multiple row selection', () => {
      const onRowSelect = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          selectable
          multiSelect
          onRowSelect={onRowSelect}
        />
      );
      
      const checkboxes = screen.getAllByRole('checkbox');
      fireEvent.click(checkboxes[1]); // First row
      fireEvent.click(checkboxes[2]); // Second row
      
      expect(onRowSelect).toHaveBeenCalledWith([mockUsers[0], mockUsers[1]]);
    });

    it('should handle select all functionality', () => {
      const onRowSelect = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          selectable
          multiSelect
          onRowSelect={onRowSelect}
          pageSize={3} // Only show first 3 rows
        />
      );
      
      const selectAllCheckbox = screen.getAllByRole('checkbox')[0];
      fireEvent.click(selectAllCheckbox);
      
      expect(onRowSelect).toHaveBeenCalledWith(mockUsers.slice(0, 3));
    });

    it('should handle row click selection', () => {
      const onRowSelect = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          selectable
          onRowSelect={onRowSelect}
        />
      );
      
      const firstRow = screen.getByRole('button', { name: /select row 1/i }).closest('tr');
      fireEvent.click(firstRow!);
      
      expect(onRowSelect).toHaveBeenCalledWith([mockUsers[0]]);
    });
  });

  describe('Pagination', () => {
    it('should render pagination controls', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          pageSize={2}
        />
      );
      
      expect(screen.getByText('Showing 1 to 2 of 5 entries')).toBeInTheDocument();
      expect(screen.getByLabelText('Next page')).toBeInTheDocument();
      expect(screen.getByLabelText('Previous page')).toBeInTheDocument();
    });

    it('should handle page navigation', () => {
      const onPageChange = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          pageSize={2}
          onPageChange={onPageChange}
        />
      );
      
      const nextButton = screen.getByLabelText('Next page');
      fireEvent.click(nextButton);
      
      expect(onPageChange).toHaveBeenCalledWith(2, 2);
    });

    it('should handle page size changes', () => {
      const onPageChange = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          pageSize={2}
          pageSizeOptions={[2, 5, 10]}
          onPageChange={onPageChange}
        />
      );
      
      const pageSizeSelect = screen.getByLabelText('Show:').nextElementSibling as HTMLSelectElement;
      fireEvent.change(pageSizeSelect, { target: { value: '5' } });
      
      expect(onPageChange).toHaveBeenCalledWith(1, 5);
    });

    it('should disable pagination buttons appropriately', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          pageSize={10} // All data fits on one page
        />
      );
      
      const prevButton = screen.getByLabelText('Previous page');
      const nextButton = screen.getByLabelText('Next page');
      
      expect(prevButton).toBeDisabled();
      expect(nextButton).toBeDisabled();
    });
  });

  describe('Custom Rendering', () => {
    it('should use custom render function for columns', () => {
      const columnsWithCustomRender: Column<TestUser>[] = [
        { 
          id: 'name', 
          header: 'Full Name', 
          accessor: 'name',
          render: (value, row) => `${value} (${row.age} years old)`
        }
      ];
      
      render(<DataTable columns={columnsWithCustomRender} data={mockUsers} />);
      
      expect(screen.getByText('John Doe (30 years old)')).toBeInTheDocument();
    });

    it('should apply custom row className', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          rowClassName={(row) => row.active ? 'active-user' : 'inactive-user'}
          pageSize={2}
        />
      );
      
      const rows = screen.getAllByRole('row');
      const dataRows = rows.slice(2); // Skip header and filter rows
      
      expect(dataRows[0]).toHaveClass('active-user'); // John Doe is active
      expect(dataRows[1]).toHaveClass('inactive-user'); // Jane Smith is inactive
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels and roles', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          selectable
        />
      );
      
      expect(screen.getByRole('table')).toBeInTheDocument();
      
      const columnHeaders = screen.getAllByRole('columnheader');
      expect(columnHeaders.length).toBeGreaterThan(0);
      
      const selectAllCheckbox = screen.getByLabelText('Select all rows');
      expect(selectAllCheckbox).toBeInTheDocument();
      
      const firstRowCheckbox = screen.getByLabelText('Select row 1');
      expect(firstRowCheckbox).toBeInTheDocument();
    });

    it('should support keyboard navigation for sortable headers', () => {
      render(<DataTable columns={defaultColumns} data={mockUsers} />);
      
      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
      expect(nameHeader).toHaveAttribute('tabIndex', '0');
      
      nameHeader.focus();
      fireEvent.keyDown(nameHeader, { key: ' ' });
      expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
    });

    it('should support keyboard navigation for row selection', () => {
      const onRowSelect = vi.fn();
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          selectable
          onRowSelect={onRowSelect}
        />
      );
      
      const firstRow = screen.getAllByRole('button')[1]; // Skip select all
      firstRow.focus();
      fireEvent.keyDown(firstRow, { key: 'Enter' });
      
      expect(onRowSelect).toHaveBeenCalledWith([mockUsers[0]]);
    });
  });

  describe('Responsive Behavior', () => {
    it('should apply responsive class when responsive is true', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          responsive
        />
      );
      
      const container = screen.getByRole('table').closest('.table-container');
      expect(container).toHaveClass('table-responsive');
    });
  });

  describe('Performance Features', () => {
    it('should disable filtering when filterable is false', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          filterable={false}
        />
      );
      
      expect(screen.queryByPlaceholderText('Filter Name...')).not.toBeInTheDocument();
    });

    it('should disable sorting when sortable is false', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          sortable={false}
        />
      );
      
      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
      expect(nameHeader).not.toHaveClass('table-header-sortable');
    });

    it('should disable pagination when pagination is false', () => {
      render(
        <DataTable 
          columns={defaultColumns} 
          data={mockUsers}
          pagination={false}
        />
      );
      
      expect(screen.queryByText(/Showing \d+ to \d+ of \d+ entries/)).not.toBeInTheDocument();
    });
  });
});