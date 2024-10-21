import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import Button from '@mui/material/Button';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import { useWorkOrder } from './context';

// @icons
import { getUserDate } from 'utils/date-formatter';

const Table = () => {
  const { filterdData, isPending } = useWorkOrder();

  const columns = useMemo(() => {
    const PriorityEnum = {
      none: <Chip color="primary" skin="light" label="None" sx={{ py: 1, px: 2 }} />,
      L: <Chip color="success" skin="light" label="Low" sx={{ py: 1, px: 2 }} />,
      M: <Chip color="warning" skin="light" label="Medium" sx={{ py: 1, px: 2 }} />,
      H: <Chip color="error" skin="light" label="High" sx={{ py: 1, px: 2 }} />
    };
    return [
      {
        accessorKey: 'pm_no',
        header: 'PM #',
        size: 60
      },
      {
        accessorKey: 'pm_title',
        header: 'PM Title',
        size: 150
      },
      {
        accessorFn: (row) => getUserDate(row.createdDate),
        header: 'Created Date',
        size: 100
      },
      {
        accessorFn: (row) => PriorityEnum[row.priority],
        header: 'Priority',
        size: 100
      },
      {
        accessorFn: (row) => {
          return row.generated_status ? (
            'Generated'
          ) : (
            <Button variant="outlined" size="small">
              Generate work order(s)
            </Button>
          );
        },
        header: 'Generated Status',
        size: 100
      }
    ];
  }, []);

  const table = useTable({
    data: filterdData,
    columns,
    state: { showSkeletons: isPending }
  });
  return (
    <>
      <MaterialReactTable table={table} />
    </>
  );
};

export default Table;
