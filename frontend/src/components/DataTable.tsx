import React, { useState, useMemo, useCallback } from 'react';
import { LoadingSpinner, Skeleton } from './LoadingComponents';

/* ===== TYPE DEFINITIONS ===== */

export interface Column<T = any> {
  id: string;
  header: string;
  accessor: string | ((row: T) => any);
  sortable?: boolean;
  filterable?: boolean;
  width?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T, index: number) => React.ReactNode;
  filterType?: 'text' | 'select' | 'number' | 'date' | 'boolean';
  filterOptions?: Array<{ value: any; label: string }>;
}

export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

export interface FilterConfig {
  [key: string]: any;
}

export interface PaginationConfig {
  page: number;
  pageSize: number;
  total: number;
}

export interface DataTableProps<T = any> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  sortable?: boolean;
  filterable?: boolean;
  pagination?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  striped?: boolean;
  bordered?: boolean;
  hover?: boolean;
  compact?: boolean;
  responsive?: boolean;
  selectable?: boolean;
  multiSelect?: boolean;
  selectedRows?: T[];
  onRowSelect?: (selectedRows: T[]) => void;
  onSort?: (sortConfig: SortConfig | null) => void;
  onFilter?: (filters: FilterConfig) => void;
  onPageChange?: (page: number, pageSize: number) => void;
  className?: string;
  rowClassName?: string | ((row: T, index: number) => string);
  emptyMessage?: string;
  loadingMessage?: string;
  stickyHeader?: boolean;
  virtualScrolling?: boolean;
  rowHeight?: number;
  getRowId?: (row: T, index: number) => string | number;
}

/* ===== UTILITY FUNCTIONS ===== */

const getCellValue = <T,>(row: T, accessor: string | ((row: T) => any)): any => {
  if (typeof accessor === 'function') {
    return accessor(row);
  }
  
  return accessor.split('.').reduce((obj, key) => obj?.[key], row as any);
};

const sortData = <T,>(data: T[], sortConfig: SortConfig | null, columns: Column<T>[]): T[] => {
  if (!sortConfig) return data;
  
  return [...data].sort((a, b) => {
    const column = columns.find(col => col.id === sortConfig.key);
    if (!column) return 0;
    
    const aValue = getCellValue(a, column.accessor);
    const bValue = getCellValue(b, column.accessor);
    
    if (aValue === bValue) return 0;
    
    let comparison = 0;
    if (aValue === null || aValue === undefined) comparison = 1;
    else if (bValue === null || bValue === undefined) comparison = -1;
    else if (typeof aValue === 'string' && typeof bValue === 'string') {
      comparison = aValue.localeCompare(bValue);
    } else if (typeof aValue === 'number' && typeof bValue === 'number') {
      comparison = aValue - bValue;
    } else if (aValue instanceof Date && bValue instanceof Date) {
      comparison = aValue.getTime() - bValue.getTime();
    } else {
      comparison = String(aValue).localeCompare(String(bValue));
    }
    
    return sortConfig.direction === 'desc' ? -comparison : comparison;
  });
};

const filterData = <T,>(data: T[], filters: FilterConfig, columns: Column<T>[]): T[] => {
  return data.filter(row => {
    return Object.entries(filters).every(([columnId, filterValue]) => {
      if (!filterValue && filterValue !== 0) return true;
      
      const column = columns.find(col => col.id === columnId);
      if (!column) return true;
      
      const cellValue = getCellValue(row, column.accessor);
      
      if (column.filterType === 'select') {
        return cellValue === filterValue;
      } else if (column.filterType === 'boolean') {
        return Boolean(cellValue) === Boolean(filterValue);
      } else if (column.filterType === 'number') {
        return Number(cellValue) === Number(filterValue);
      } else {
        return String(cellValue).toLowerCase().includes(String(filterValue).toLowerCase());
      }
    });
  });
};

/* ===== TABLE FILTER COMPONENT ===== */

interface TableFilterProps<T> {
  column: Column<T>;
  value: any;
  onChange: (value: any) => void;
}

const TableFilter = <T,>({ column, value, onChange }: TableFilterProps<T>) => {
  if (!column.filterable) return null;
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const newValue = e.target.value;
    onChange(newValue === '' ? null : newValue);
  };
  
  if (column.filterType === 'select' && column.filterOptions) {
    return (
      <select
        className="table-filter-select"
        value={value || ''}
        onChange={handleChange}
        aria-label={`Filter ${column.header}`}
      >
        <option value="">All</option>
        {column.filterOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (column.filterType === 'boolean') {
    return (
      <select
        className="table-filter-select"
        value={value === null ? '' : value}
        onChange={handleChange}
        aria-label={`Filter ${column.header}`}
      >
        <option value="">All</option>
        <option value="true">Yes</option>
        <option value="false">No</option>
      </select>
    );
  } else {
    return (
      <input
        type={column.filterType === 'number' ? 'number' : column.filterType === 'date' ? 'date' : 'text'}
        className="table-filter-input"
        placeholder={`Filter ${column.header}...`}
        value={value || ''}
        onChange={handleChange}
        aria-label={`Filter ${column.header}`}
      />
    );
  }
};

/* ===== PAGINATION COMPONENT ===== */

interface TablePaginationProps {
  currentPage: number;
  pageSize: number;
  total: number;
  pageSizeOptions: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

const TablePagination: React.FC<TablePaginationProps> = ({
  currentPage,
  pageSize,
  total,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange
}) => {
  const totalPages = Math.ceil(total / pageSize);
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);
  
  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onPageSizeChange(Number(e.target.value));
  };
  
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }
    
    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }
    
    rangeWithDots.push(...range);
    
    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }
    
    return rangeWithDots;
  };
  
  if (total === 0) return null;
  
  return (
    <div className="table-pagination">
      <div className="table-pagination-info">
        Showing {startItem} to {endItem} of {total} entries
      </div>
      
      <div className="table-pagination-controls">
        <div className="table-pagination-size">
          <label htmlFor="page-size-select">Show:</label>
          <select
            id="page-size-select"
            value={pageSize}
            onChange={handlePageSizeChange}
            className="table-pagination-size-select"
          >
            {pageSizeOptions.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
        
        <nav className="table-pagination-nav" aria-label="Table pagination">
          <button
            className="table-pagination-btn table-pagination-btn--prev"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            ← Previous
          </button>
          
          <div className="table-pagination-pages">
            {getVisiblePages().map((page, index) => (
              <button
                key={index}
                className={`table-pagination-btn ${page === currentPage ? 'table-pagination-btn--active' : ''} ${typeof page === 'string' ? 'table-pagination-btn--dots' : ''}`}
                onClick={() => typeof page === 'number' && onPageChange(page)}
                disabled={typeof page === 'string'}
                aria-label={typeof page === 'number' ? `Go to page ${page}` : '...'}
                aria-current={page === currentPage ? 'page' : undefined}
              >
                {page}
              </button>
            ))}
          </div>
          
          <button
            className="table-pagination-btn table-pagination-btn--next"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            Next →
          </button>
        </nav>
      </div>
    </div>
  );
};

/* ===== MAIN DATA TABLE COMPONENT ===== */

export const DataTable = <T,>({
  columns,
  data,
  loading = false,
  sortable = true,
  filterable = true,
  pagination = true,
  pageSize = 10,
  pageSizeOptions = [5, 10, 25, 50, 100],
  striped = false,
  bordered = false,
  hover = true,
  compact = false,
  responsive = true,
  selectable = false,
  multiSelect = false,
  selectedRows = [],
  onRowSelect,
  onSort,
  onFilter,
  onPageChange,
  className = '',
  rowClassName,
  emptyMessage = 'No data available',
  loadingMessage = 'Loading data...',
  stickyHeader = false,
  getRowId = (_row, index) => index
}: DataTableProps<T>) => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [filters, setFilters] = useState<FilterConfig>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [currentPageSize, setCurrentPageSize] = useState(pageSize);
  const [internalSelectedRows, setInternalSelectedRows] = useState<T[]>(selectedRows);
  
  // Sync external selected rows
  React.useEffect(() => {
    setInternalSelectedRows(selectedRows);
  }, [selectedRows]);
  
  const handleSort = useCallback((columnId: string) => {
    const column = columns.find(col => col.id === columnId);
    if (!column?.sortable) return;
    
    let newSortConfig: SortConfig | null = null;
    
    if (!sortConfig || sortConfig.key !== columnId) {
      newSortConfig = { key: columnId, direction: 'asc' };
    } else if (sortConfig.direction === 'asc') {
      newSortConfig = { key: columnId, direction: 'desc' };
    } else {
      newSortConfig = null;
    }
    
    setSortConfig(newSortConfig);
    onSort?.(newSortConfig);
  }, [sortConfig, columns, onSort]);
  
  const handleFilter = useCallback((columnId: string, value: any) => {
    const newFilters = { ...filters, [columnId]: value };
    if (!value && value !== 0) {
      delete newFilters[columnId];
    }
    
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filtering
    onFilter?.(newFilters);
  }, [filters, onFilter]);
  
  const handleRowSelect = useCallback((row: T, selected: boolean) => {
    let newSelection: T[] = [];
    
    if (multiSelect) {
      if (selected) {
        newSelection = [...internalSelectedRows, row];
      } else {
        newSelection = internalSelectedRows.filter(r => getRowId(r, 0) !== getRowId(row, 0));
      }
    } else {
      newSelection = selected ? [row] : [];
    }
    
    setInternalSelectedRows(newSelection);
    onRowSelect?.(newSelection);
  }, [internalSelectedRows, multiSelect, onRowSelect, getRowId]);
  
  const handleSelectAll = useCallback((selected: boolean) => {
    const newSelection = selected ? [...processedData] : [];
    setInternalSelectedRows(newSelection);
    onRowSelect?.(newSelection);
  }, [onRowSelect]);
  
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    onPageChange?.(page, currentPageSize);
  }, [currentPageSize, onPageChange]);
  
  const handlePageSizeChange = useCallback((newPageSize: number) => {
    setCurrentPageSize(newPageSize);
    setCurrentPage(1);
    onPageChange?.(1, newPageSize);
  }, [onPageChange]);
  
  // Process data (filter, sort, paginate)
  const processedData = useMemo(() => {
    let result = [...data];
    
    // Apply filters
    result = filterData(result, filters, columns);
    
    // Apply sorting
    result = sortData(result, sortConfig, columns);
    
    return result;
  }, [data, filters, sortConfig, columns]);
  
  const paginatedData = useMemo(() => {
    if (!pagination) return processedData;
    
    const startIndex = (currentPage - 1) * currentPageSize;
    return processedData.slice(startIndex, startIndex + currentPageSize);
  }, [processedData, pagination, currentPage, currentPageSize]);
  
  const isRowSelected = useCallback((row: T) => {
    return internalSelectedRows.some(r => getRowId(r, 0) === getRowId(row, 0));
  }, [internalSelectedRows, getRowId]);
  
  const isAllSelected = paginatedData.length > 0 && paginatedData.every(row => isRowSelected(row));
  const isIndeterminate = paginatedData.some(row => isRowSelected(row)) && !isAllSelected;
  
  const tableClasses = [
    'table',
    striped && 'table-striped',
    bordered && 'table-bordered',
    hover && 'table-hover',
    compact && 'table-compact',
    stickyHeader && 'table-sticky-header',
    className
  ].filter(Boolean).join(' ');
  
  const containerClasses = [
    'table-container',
    responsive && 'table-responsive',
    loading && 'table-loading'
  ].filter(Boolean).join(' ');
  
  if (loading) {
    return (
      <div className={containerClasses}>
        <div className="table-loading-overlay">
          <LoadingSpinner size="lg" />
          <p>{loadingMessage}</p>
        </div>
        <table className={tableClasses}>
          <thead>
            <tr>
              {selectable && <th className="table-checkbox-header"></th>}
              {columns.map(column => (
                <th key={column.id}>
                  <Skeleton variant="text" width="80%" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: currentPageSize }).map((_, index) => (
              <tr key={index}>
                {selectable && <td><Skeleton variant="text" width="20px" /></td>}
                {columns.map(column => (
                  <td key={column.id}>
                    <Skeleton variant="text" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  
  return (
    <div className="data-table-wrapper">
      <div className={containerClasses}>
        <table className={tableClasses}>
          <thead>
            {filterable && (
              <tr className="table-filter-row">
                {selectable && <th className="table-checkbox-header"></th>}
                {columns.map(column => (
                  <th key={`filter-${column.id}`} className="table-filter-header">
                    <TableFilter
                      column={column}
                      value={filters[column.id]}
                      onChange={(value) => handleFilter(column.id, value)}
                    />
                  </th>
                ))}
              </tr>
            )}
            
            <tr className="table-header-row">
              {selectable && (
                <th className="table-checkbox-header">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    ref={input => {
                      if (input) input.indeterminate = isIndeterminate;
                    }}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {columns.map(column => (
                <th
                  key={column.id}
                  className={`table-header ${column.sortable && sortable ? 'table-header-sortable' : ''} ${sortConfig?.key === column.id ? `sort-${sortConfig.direction}` : ''}`}
                  data-width={column.width}
                  data-min-width={column.minWidth}
                  data-max-width={column.maxWidth}
                  data-align={column.align}
                  onClick={() => column.sortable && sortable && handleSort(column.id)}
                  role={column.sortable && sortable ? 'columnheader' : 'columnheader'}
                  tabIndex={column.sortable && sortable ? 0 : undefined}
                  aria-sort={
                    sortConfig?.key === column.id
                      ? (sortConfig.direction === 'asc' ? 'ascending' : 'descending')
                      : (column.sortable ? 'none' : undefined)
                  }
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && column.sortable && sortable) {
                      e.preventDefault();
                      handleSort(column.id);
                    }
                  }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="table-empty-message"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, index) => {
                const actualIndex = (currentPage - 1) * currentPageSize + index;
                const rowId = getRowId(row, actualIndex);
                const selected = isRowSelected(row);
                const rowClasses = [
                  selected && 'table-row-selected',
                  typeof rowClassName === 'function' ? rowClassName(row, actualIndex) : rowClassName
                ].filter(Boolean).join(' ');
                
                return (
                  <tr
                    key={rowId}
                    className={rowClasses}
                    onClick={() => selectable && handleRowSelect(row, !selected)}
                    role={selectable ? 'button' : undefined}
                    tabIndex={selectable ? 0 : undefined}
                    aria-selected={selectable ? selected : undefined}
                    onKeyDown={(e) => {
                      if (selectable && (e.key === 'Enter' || e.key === ' ')) {
                        e.preventDefault();
                        handleRowSelect(row, !selected);
                      }
                    }}
                  >
                    {selectable && (
                      <td className="table-checkbox-cell">
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={(e) => {
                            e.stopPropagation();
                            handleRowSelect(row, e.target.checked);
                          }}
                          aria-label={`Select row ${actualIndex + 1}`}
                        />
                      </td>
                    )}
                    {columns.map(column => {
                      const value = getCellValue(row, column.accessor);
                      const cellContent = column.render 
                        ? column.render(value, row, actualIndex)
                        : value?.toString() || '';
                      
                      return (
                        <td
                          key={column.id}
                          className={`table-cell ${column.align ? `text-${column.align}` : ''}`}
                        >
                          {cellContent}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      
      {pagination && processedData.length > 0 && (
        <TablePagination
          currentPage={currentPage}
          pageSize={currentPageSize}
          total={processedData.length}
          pageSizeOptions={pageSizeOptions}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      )}
    </div>
  );
};

export default DataTable;