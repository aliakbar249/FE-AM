import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @redux
import { useSelector } from 'react-redux';
import { selectFilteredMeters, selectMeterLoading } from 'features/meter/meterSlice';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { meter_add } from 'layouts/navigation';

// @icons
import { IconPencil } from '@tabler/icons-react';

const Table = () => {
  const navigate = useNavigate();

  // Redux selectors
  const filteredData = useSelector(selectFilteredMeters);
  const isPending = useSelector(selectMeterLoading);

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
        accessorFn: (row) => `${row?.unitConfig?.name || 'N/A'} (${row?.unitConfig?.code || 'N/A'})`,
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
        accessorFn: (row) => statusEnum[row?.status] || 'N/A',
        header: 'Status',
        size: 150,
        grow: true
      }
    ];
  }, []);

  const table = useTable({
    data: filteredData || [], // Ensure data is an array
    columns,
    enableRowActions: true,
    renderRowActions: ({ row }) => {
      return (
        <Box>
          <IconButton onClick={() => navigate(`${meter_add.parent.path + meter_add.path}/${row.original._id}`)}>
            <IconPencil />
          </IconButton>
        </Box>
      );
    },
    state: { showSkeletons: isPending }
  });

  return isPending ? (
    <div>Loading...</div> // Replace with a skeleton loader if needed
  ) : (
    <MaterialReactTable table={table} />
  );
};

export default Table;
