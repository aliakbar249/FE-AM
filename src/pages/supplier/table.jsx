import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @project
import useTable from 'hooks/useTable';
import { useSupplier } from './context';
import Chip from 'components/mui/chip';
import IconButton from '@mui/material/IconButton';
import { setup, supplier_add } from 'layouts/navigation';
import Box from '@mui/material/Box';

// @icons
import { IconPencil } from '@tabler/icons-react';

const Table = () => {
  const { filterdData, isPending } = useSupplier();
  const navigate = useNavigate();
  const columns = useMemo(() => {
    const statusEnum = {
      active: <Chip skin="light" label="Active" color="success" />,
      inActive: <Chip skin="light" label="In-Active" color="error" />
    };
    return [
      {
        accessorKey: 'name',
        header: 'Name',
        size: 150,
        grow: true
      },
      {
        accessorKey: 'code',
        header: 'Code',
        size: 100,
        grow: true
      },
      {
        accessorKey: 'country',
        header: 'Country',
        size: 100,
        grow: true
      },
      {
        accessorKey: 'city',
        header: 'City',
        size: 100,
        grow: true
      },
      {
        accessorKey: 'address',
        header: 'Address',
        size: 100,
        grow: true
      },
      {
        accessorKey: 'phone',
        header: 'Phone',
        size: 100,
        grow: true
      },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 150,
        grow: true
      }
    ];
  }, []);

  const table = useTable({
    data: filterdData,
    columns,
    enableRowActions: true,
    renderRowActions: ({ row }) => {
      return (
        <Box>
          <IconButton onClick={() => navigate(`${setup.path + supplier_add.parent.path + supplier_add.path}/${row.original._id}`)}>
            <IconPencil />
          </IconButton>
        </Box>
      );
    },
    state: { showSkeletons: isPending }
  });
  return <MaterialReactTable table={table} />;
};

export default Table;
