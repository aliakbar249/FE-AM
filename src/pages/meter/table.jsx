import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @project
import useTable from 'hooks/useTable';
import { useMeter } from './context';
import Chip from 'components/mui/chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { meter_add, setup } from 'layouts/navigation';

// @icons
import { IconPencil } from '@tabler/icons-react';

const Table = () => {
  const { filterdData, isPending } = useMeter();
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
        accessorFn: (row) => `${row['unitConfig'].name} (${row['unitConfig'].code})`,
        header: 'Unit of measurement',
        size: 150,
        grow: true
      },
      {
        accessorKey: 'readingType',
        header: 'Reading Type',
        size: 100,
        grow: true
      },
      {
        accessorKey: 'meterType',
        header: 'Meter Type',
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
          <IconButton onClick={() => navigate(`${setup.path + meter_add.parent.path + meter_add.path}/${row.original._id}`)}>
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
