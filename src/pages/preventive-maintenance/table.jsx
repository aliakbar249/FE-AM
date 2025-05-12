import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { MaterialReactTable } from 'material-react-table';
import { toast } from 'sonner';

// @mui
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import { getUserDate } from 'utils/date-formatter';
import PMDetailModal from './view/PMDetailModal';
import { GenerateWorkOrder } from 'services/work-order';
import { selectFilteredPreventiveMaintenance } from 'features/preventive-maintenance/preventiveMaintenanceSlice';

const Table = () => {
  const filteredData = useSelector(selectFilteredPreventiveMaintenance);
  const isPending = useSelector((state) => state.preventiveMaintenance.isPending);

  const [selectedRow, setSelectedRow] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [loadingId, setLoadingId] = useState(null);

  const handleViewClick = (row) => {
    setSelectedRow(row);
    setModalVisible(true);
  };

  const handleGenerateWorkOrder = async (pm_id) => {
    if (!pm_id) {
      toast.error('Error: PM ID is missing!');
      return;
    }

    try {
      setLoadingId(pm_id);
      await GenerateWorkOrder(pm_id);

      toast.success('Work Order Generated Successfully!');
      // Consider dispatching fetchPreventiveMaintenanceList() here to refresh data from server
    } catch (error) {
      toast.error('Failed to generate work order.');
    } finally {
      setLoadingId(null);
    }
  };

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
        accessorFn: (row) =>
          row.generated_status === '1' || row.generated_status === true ? (
            'Generated'
          ) : (
            <Button
              variant="outlined"
              size="small"
              onClick={() => handleGenerateWorkOrder(row._id)}
              disabled={loadingId === row._id}
            >
              {loadingId === row._id ? 'Generating...' : 'Generate work order(s)'}
            </Button>
          ),
        header: 'Generated Status',
        size: 100
      },
      {
        accessorKey: 'actions',
        header: 'Action',
        size: 60,
        Cell: ({ row }) => (
          <IconButton
            onClick={() => handleViewClick(row.original)}
            color="primary"
            size="small"
          >
            <VisibilityIcon />
          </IconButton>
        )
      }
    ];
  }, [loadingId, handleGenerateWorkOrder]);

  const table = useTable({
    data: filteredData,
    columns,
    state: { showSkeletons: isPending }
  });

  return (
    <>
      <MaterialReactTable table={table} />
      {selectedRow && (
        <PMDetailModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          row={selectedRow}
        />
      )}
    </>
  );
};

export default Table;
