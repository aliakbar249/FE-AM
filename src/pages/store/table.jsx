import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @redux
import { useSelector } from 'react-redux';
import { selectFilteredStores, selectStoreLoading } from 'features/store/storeSlice';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';

// @icons
import { IconPencil } from '@tabler/icons-react';
import { inventory, store_add } from 'layouts/navigation';

const Table = () => {
  const data = useSelector(selectFilteredStores);
  const isPending = useSelector(selectStoreLoading);
  const navigate = useNavigate();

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
        accessorKey: 'address',
        header: 'Address',
        size: 100,
        grow: true,
      },
      {
        accessorKey: 'glAccount',
        header: 'GL Account',
        size: 100,
        grow: true,
      },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 150,
        grow: true,
      },
    ];
  }, []);

  const table = useTable({
    data: data || [], // Ensure data is always an array
    columns,
    enableRowActions: true,
    renderRowActions: ({ row }) => {
      return (
        <Box>
          <IconButton onClick={() => navigate(`${inventory.path + store_add.parent.path + store_add.path}/${row.original._id}`)}>
            <IconPencil />
          </IconButton>
        </Box>
      );
    },
    state: { showSkeletons: isPending },
  });

  return <MaterialReactTable table={table} />;
};

export default Table;