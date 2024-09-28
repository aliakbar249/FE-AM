import React, { useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import Badge from '@mui/material/Badge';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';

// @icons
import { IconTrash, IconEdit, IconDotsVertical } from '@tabler/icons-react';
import { IconBookmark } from '@tabler/icons-react';

const generateRandomRecord = (index) => {
  const titles = [
    'AC filter',
    'Heater service',
    'Water leakage',
    'Electrical issue',
    'Pest control',
    'Painting',
    'Carpentry',
    'Cleaning',
    'Plumbing',
    'HVAC check'
  ];
  const priorities = ['High', 'Medium', 'Low'];
  const assignees = ['mehmood', 'nabeel', 'ali', 'sara', 'john', 'doe'];
  const locations = ['DHA Phase 6, Lahore', 'Gulberg, Lahore', 'Faisal Town, Lahore', 'Model Town, Lahore', 'Bahria Town, Lahore'];
  const assets = ['Nuts', 'Bolts', 'Wires', 'Pipes', 'Fixtures', 'Cables'];

  return {
    due: `09/${((index % 30) + 1).toString().padStart(2, '0')}/24 - ${Math.floor(Math.random() * 12) + 1}:${Math.floor(Math.random() * 60)
      .toString()
      .padStart(2, '0')} ${Math.random() > 0.5 ? 'am' : 'pm'}`,
    workOrder: String(index + 1).padStart(3, '0'),
    status: index % 2 === 0 ? 'open' : 'closed',
    title: titles[index % titles.length],
    priority: priorities[index % priorities.length],
    assignee: [assignees[index % assignees.length], assignees[(index + 1) % assignees.length]],
    location: locations[index % locations.length],
    assets: [assets[index % assets.length], assets[(index + 1) % assets.length]],
    lastUpdate: `09/${((index % 30) + 1).toString().padStart(2, '0')}/24 - ${Math.floor(Math.random() * 12) + 1}:${Math.floor(
      Math.random() * 60
    )
      .toString()
      .padStart(2, '0')} ${Math.random() > 0.5 ? 'am' : 'pm'}`
  };
};

const Table = () => {
  const data = useMemo(() => {
    return Array.from({ length: 40 }, (_, index) => generateRandomRecord(index));
  }, []);

  const columns = useMemo(() => {
    const statusEnum = {
      open: (
        <Stack direction={'row'} alignItems={'center'}>
          <Badge color="success" />
          <Typography>Open</Typography>
        </Stack>
      ),
      closed: (
        <Stack direction={'row'} alignItems={'center'}>
          <Badge color="error" />
          <Typography>Closed</Typography>
        </Stack>
      )
    };
    const priorityEnum = {
      High: <Chip color="error" skin="light" label="High" sx={{ py: 1, px: 2 }} />,
      Low: <Chip color="info" skin="light" label="Low" sx={{ py: 1, px: 2 }} />,
      Medium: <Chip color="warning" skin="light" label="Med" sx={{ py: 1, px: 2 }} />
    };
    return [
      {
        accessorKey: 'due',
        header: 'Due',
        size: 140
      },
      {
        accessorKey: 'workOrder',
        header: 'WO #',
        size: 60
      },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 100
      },
      {
        accessorKey: 'title',
        header: 'Work Order Title',
        size: 150
      },
      {
        accessorFn: (row) => priorityEnum[row.priority],
        header: 'Priority',
        muiTableBodyCellProps: {
          align: 'left'
        },
        size: 100
      },
      {
        accessorKey: 'location',
        header: 'Location',
        size: 150
      },
      {
        accessorFn: (row) => row.assets.join(', '),
        header: 'Assets',
        size: 150
      },
      {
        accessorKey: 'lastUpdate',
        header: 'Last Update',
        size: 140
      }
    ];
  }, []);

  const [anchorEl, setAnchorEl] = useState(null);
  const [, setCurrentRow] = useState(null);

  const handleMenuOpen = (event, row) => {
    setAnchorEl(event.currentTarget);
    setCurrentRow(row);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setCurrentRow(null);
  };

  const table = useTable({
    data,
    columns,
    enableRowSelection: true,
    enableRowActions: true,
    positionActionsColumn: 'last',
    renderRowActions: () => (
      <Box>
        <IconButton onClick={() => console.info('Bookmarked')}>
          <IconBookmark />
        </IconButton>
        <IconButton onClick={handleMenuOpen}>
          <IconDotsVertical />
        </IconButton>
      </Box>
    )
  });
  return (
    <>
      <MaterialReactTable table={table} />
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={() => console.info('Edit')}>
          <IconEdit /> Edit
        </MenuItem>
        <MenuItem onClick={() => console.info('Delete')}>
          <IconTrash /> Delete
        </MenuItem>
      </Menu>
    </>
  );
};

export default Table;
