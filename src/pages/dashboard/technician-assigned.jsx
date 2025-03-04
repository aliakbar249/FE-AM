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
        accessorKey: 'asset',
        header: 'Asset ID',
        Cell: ({ row }) => row.original.asset_code || row.original.asset_or_location_name || 'N/A'
      },
      {
        accessorKey: 'technician',
        header: 'Technician',
        Cell: ({ row }) => (row.original.assignee?.length ? row.original.assignee.map((a) => a.user_name).join(', ') : 'Unassigned')
      },
      {
        accessorKey: 'priority',
        header: 'Priority',
        Cell: ({ row }) => row.original.priority || 'Normal'
      },
      {
        accessorKey: 'dueDate',
        header: 'Due Date',
        Cell: ({ row }) => (row.original.due_date ? new Date(row.original.due_date).toLocaleDateString() : 'N/A')
      },
      {
        accessorKey: 'status',
        header: 'Status',
        Cell: ({ row }) => chipEnum[row.original.status] || chipEnum.pending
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
