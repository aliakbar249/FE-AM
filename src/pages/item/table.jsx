import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @redux
import { useSelector } from 'react-redux';
import { selectFilteredItems, selectItemLoading } from 'features/item/itemSlice';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import { inventory, item_add } from 'layouts/navigation';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';

// @icons
import { IconPencil } from '@tabler/icons-react';

const Table = () => {
  const data = useSelector(selectFilteredItems);
  const isPending = useSelector(selectItemLoading);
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
        accessorKey: 'description',
        header: 'Description',
        size: 180,
        grow: true,
      },
      {
        accessorKey: 'modelName',
        header: 'Model Name',
        size: 180,
        grow: true,
      },
      {
        accessorFn: (row) => {
          if (row?.orderUnitConfig) {
            return `${row?.orderUnitConfig?.name} (${row?.orderUnitConfig?.code})`;
          }
          return 'N/A';
        },
        header: 'Purchasing Unit',
        size: 120,
      },
      {
        accessorFn: (row) => {
          if (row?.issuedUnitConfig) {
            return `${row?.issuedUnitConfig?.name} (${row?.issuedUnitConfig?.code})`;
          }
          return 'N/A';
        },
        header: 'Issue Unit',
        size: 120,
      },
      {
        accessorFn: (row) => String(row['isSparePart']),
        header: 'Is Spare Part',
        size: 100,
      },
      {
        accessorFn: (row) => String(row['isServiceItem']),
        header: 'Is Service Item',
        size: 100,
      },
      {
        accessorKey: 'itemGlAccount',
        header: 'GL Account',
        size: 140,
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
          <IconButton onClick={() => navigate(`${inventory.path + item_add.parent.path + item_add.path}/${row.original._id}`)}>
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