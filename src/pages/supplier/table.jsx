import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

// @redux
import { useSelector } from 'react-redux';
import { selectFilteredSuppliers, selectSupplierLoading } from 'features/supplier/supplierSlice';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import IconButton from '@mui/material/IconButton';
import { supplier_add } from 'layouts/navigation';

// @icons
import { IconPencil } from '@tabler/icons-react';

const Table = () => {
  const navigate = useNavigate();

  // Redux selectors
  const data = useSelector(selectFilteredSuppliers);
  const isPending = useSelector(selectSupplierLoading);

  const columns = useMemo(() => {
    const statusEnum = {
      active: <Chip skin="light" label="Active" color="success" />,
      inActive: <Chip skin="light" label="In-Active" color="error" />,
    };
    return [
      {
        accessorKey: 'name',
        header: 'Name',
        size: 150,
        grow: true,
      },
      {
        accessorKey: 'code',
        header: 'Code',
        size: 100,
        grow: true,
      },
      {
        accessorKey: 'country',
        header: 'Country',
        size: 100,
        grow: true,
      },
      {
        accessorKey: 'city',
        header: 'City',
        size: 100,
        grow: true,
      },
      {
        accessorKey: 'address',
        header: 'Address',
        size: 100,
        grow: true,
      },
      {
        accessorKey: 'phone',
        header: 'Phone',
        size: 100,
        grow: true,
      },
      {
        accessorFn: (row) => statusEnum[row.status] || 'N/A',
        header: 'Status',
        size: 150,
        grow: true,
      },
    ];
  }, []);

  const table = useTable({
    data: data || [], // Ensure data is an array
    columns,
    enableRowActions: true,
    renderRowActions: ({ row }) => {
      return (
        <Box>
          <IconButton onClick={() => navigate(`${supplier_add.parent.path + supplier_add.path}/${row.original._id}`)}>
            <IconPencil />
          </IconButton>
        </Box>
      );
    },
    state: { showSkeletons: isPending },
  });

  return isPending ? (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight={120}>
      <CircularProgress size={32} color="primary" />
    </Box>
  ) : (
    <MaterialReactTable table={table} />
  );
};

export default Table;