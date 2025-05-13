import React, { useMemo, useState, useCallback, useRef } from 'react';
import { useDispatch } from 'react-redux';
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
import { selectFilteredPreventiveMaintenance, updateGeneratedStatus } from 'features/preventive-maintenance/preventiveMaintenanceSlice';
import { fetchWorkOrders, invalidateCache, selectFilteredWorkOrders, selectIsLoading, setLastGenerated } from 'features/workOrders/workOrdersSlice';

const Table = () => {
  const filteredData = useSelector(selectFilteredPreventiveMaintenance);
  const isPending = useSelector((state) => state.preventiveMaintenance.isPending);
  const workOrders = useSelector(selectFilteredWorkOrders);
  const workOrdersLoading = useSelector(selectIsLoading);

  const [selectedRow, setSelectedRow] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [processingIds, setProcessingIds] = useState(new Set());
  const processingIdsRef = useRef(new Set());

  const dispatch = useDispatch();

  const handleViewClick = (row) => {
    setSelectedRow(row);
    setModalVisible(true);
  };

  const handleGenerateWorkOrder = useCallback(async (pm_id) => {
    if (!pm_id) {
      toast.error('Error: PM ID is missing!');
      return;
    }

    // Synchronously check and set in the ref
    if (processingIdsRef.current.has(pm_id)) {
      return;
    }
    processingIdsRef.current.add(pm_id);
    setProcessingIds(new Set(processingIdsRef.current)); // update state for UI

    try {
      const response = await GenerateWorkOrder(pm_id);
      if (response) {
        dispatch(updateGeneratedStatus({ pm_id }));
        // Set lastGenerated and fetch fresh data
        dispatch(setLastGenerated(Date.now()));
        dispatch(invalidateCache());
        await dispatch(fetchWorkOrders()).unwrap();
        toast.success('Work Order Generated Successfully!');
      }
    } catch (error) {
      console.error('Error generating work order:', error);
      toast.error('Failed to generate work order.');
    } finally {
      processingIdsRef.current.delete(pm_id);
      setProcessingIds(new Set(processingIdsRef.current));
    }
  }, [dispatch]);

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
            <Chip color="success" skin="light" label="Generated" sx={{ py: 1, px: 2 }} />
          ) : (
            <Button 
              variant="outlined" 
              size="small" 
              onClick={() => handleGenerateWorkOrder(row._id)} 
              disabled={processingIds.has(row._id) || row.generated_status === '1' || row.generated_status === true}
              sx={{
                minWidth: '150px',
                '&.Mui-disabled': {
                  backgroundColor: '#f5f5f5',
                  color: 'rgba(0, 0, 0, 0.26)'
                }
              }}
            >
              {processingIds.has(row._id) ? 'Generating...' : 'Generate work order(s)'}
            </Button>
          ),
        header: 'Generated Status',
        size: 150
      },
      {
        accessorKey: 'actions',
        header: 'Action',
        size: 60,
        Cell: ({ row }) => (
          <IconButton onClick={() => handleViewClick(row.original)} color="primary" size="small">
            <VisibilityIcon />
          </IconButton>
        )
      }
    ];
  }, [processingIds, handleGenerateWorkOrder]);

  const table = useTable({
    data: filteredData,
    columns,
    state: { showSkeletons: isPending }
  });

  return (
    <>
      <MaterialReactTable table={table} />
      {selectedRow && <PMDetailModal visible={modalVisible} onClose={() => setModalVisible(false)} row={selectedRow} />}
    </>
  );
};

export default Table;
