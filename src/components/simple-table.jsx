import React, { useState, useMemo } from 'react';
import {
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Box,
  Paper,
  Skeleton
} from '@mui/material';
import useDebounce from 'hooks/useDebounce'; // Import your custom debounce hook
import Show from './utils/show';

const SimpleDataTable = ({
  columns,
  data,
  rowsPerPageOptions = [5, 10, 25],
  showSearch = true,
  showPagination = true,
  loading = false
}) => {
  // State for pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(rowsPerPageOptions[0]);

  // State for search
  const [searchQuery, setSearchQuery] = useState('');

  // Apply debounce on searchQuery to avoid frequent state updates
  const debouncedSearchQuery = useDebounce(searchQuery, 500); // 500ms delay

  // Handle pagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to the first page when rows per page changes
  };

  // Handle search
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setPage(0); // Reset to the first page after search
  };

  // Filtered data based on debounced search query
  const filteredData = useMemo(() => {
    if (!data) {
      return [];
    }
    return data.filter((row) =>
      columns.some((column) => String(row[column.accessorKey]).toLowerCase().includes(debouncedSearchQuery.toLowerCase()))
    );
  }, [data, debouncedSearchQuery, columns]);

  // Paginated data based on current page and rows per page
  const paginatedData = useMemo(() => {
    return filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredData, page, rowsPerPage]);

  // Render skeleton rows if loading
  const renderSkeletonRows = (numColumns) => (
    <>
      {Array.from({ length: rowsPerPage }).map((_, index) => (
        <TableRow key={index}>
          {Array.from({ length: numColumns }).map((_, colIndex) => (
            <TableCell key={colIndex}>
              <Skeleton variant="rectangular" width="100%" height={30} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );

  return (
    <>
      {/* Search bar */}
      <Show.When isTrue={showSearch}>
        <Box sx={{ maxWidth: '33%' }}>
          <TextField fullWidth size="small" label="Search" variant="outlined" value={searchQuery} onChange={handleSearchChange} />
        </Box>
      </Show.When>
      <Paper sx={{ mt: 2 }}>
        {/* Table */}
        <TableContainer>
          <MuiTable>
            <TableHead sx={{ bgcolor: (theme) => theme.palette.background.default }}>
              <TableRow>
                {columns.map((column) => (
                  <TableCell key={column.accessorKey}>
                    {loading ? <Skeleton variant="text" width="100%" height={30} /> : column.header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? renderSkeletonRows(columns.length)
                : paginatedData.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      {columns.map((column) => (
                        <TableCell key={column.accessorKey}>{row[column.accessorKey]}</TableCell>
                      ))}
                    </TableRow>
                  ))}
            </TableBody>
          </MuiTable>
        </TableContainer>

        <Show.When isTrue={showPagination}>
          {/* Pagination */}
          {!loading && (
            <TablePagination
              component="div"
              count={filteredData.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={rowsPerPageOptions}
            />
          )}
        </Show.When>
      </Paper>
    </>
  );
};

export default SimpleDataTable;
