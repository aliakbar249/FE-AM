import React, { useMemo } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from 'components/mui/chip';
import { MaterialReactTable } from 'material-react-table';
import useTable from '../../hooks/useTable';

const TechnicianAssigned = ({ workOrders }) => {
  const chipEnum = {
    completed: <Chip label="Completed" color="success" skin="light" />,
    'in-progress': <Chip label="In Progress" color="warning" skin="light" />,
    pending: <Chip label="Pending" color="error" skin="light" />
  };

  const columns = useMemo(
    () => [
      {
        accessorFn: (row) => (row?.asset_code ? row.asset_code : row.asset_or_location_name || 'N/A'),
        header: 'Asset ID',
        size: 120
      },
      {
        accessorFn: (row) => (row?.assignee?.length ? row.assignee.map((a) => a.user_name).join(', ') : 'Unassigned'),
        header: 'Technician',
        size: 120
      },
      {
        accessorFn: (row) => `${row?.priority || 'N/A'}`,
        header: 'Priority',
        size: 120
      },
      {
        accessorFn: (row) => (row?.due_date ? new Date(row.due_date).toLocaleDateString() : 'N/A'),
        header: 'Due Date'
      },
      {
        accessorFn: (row) => row.status || 'pending',
        header: 'Status',
        size: 120,
        Cell: ({ cell }) => chipEnum[cell.getValue()]
      }
    ],
    []
  );

  const table = useTable({
    columns,
    data: workOrders || [],
    enableSorting: true,
    enablePagination: true
  });

  return (
    <Card>
      <CardContent>
        <Typography color="textPrimary" my={2} fontWeight={700}>
          Technician Assigned
        </Typography>
        <MaterialReactTable table={table} />
      </CardContent>
    </Card>
  );
};

export default TechnicianAssigned;
