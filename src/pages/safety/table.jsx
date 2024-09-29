import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @project
import useTable from 'hooks/useTable';
import { useSafety } from './context';
import Chip from 'components/mui/chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { safety_add } from 'layouts/navigation';

// @icons
import { IconPencil } from '@tabler/icons-react';

const Table = () => {
  const { filterdData, isPending } = useSafety();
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
        accessorKey: 'precaution',
        header: 'Precaution',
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
          <IconButton onClick={() => navigate(`/minimal${safety_add.parent.path + safety_add.path}/${row.original._id}`)}>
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
