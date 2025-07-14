import React, { useCallback, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { MaterialReactTable } from 'material-react-table';
import { useMutation } from '@tanstack/react-query';

// @mui
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import Tooltip from '@mui/material/Tooltip';

// @project
import useTable from 'hooks/useTable';
import Modal from 'components/mui/modal';
import SimpleDataTable from 'components/simple-table';
import WorkRequestDetailsModal from './view/WorkRequestDetailsModal.jsx';
import { selectFilteredWorkRequests, selectIsLoading } from 'features/work-request/workRequestSlice';
import Chip from 'components/mui/chip';

// @icons
import { IconPencil, IconEye, IconCornerDownRightDouble } from '@tabler/icons-react';
import { getAssetMeters } from 'services/assets';

const defaultSafetyModalProps = { visible: false, row: null, safetyPrecautions: [] };
const defaultMeterModalProps = { visible: false, row: null, meters: [] };
const defaultAssetModalProps = { visible: false, row: null };

const Table = () => {
  const [safetyModalProps, setSafetyModalProps] = useState(defaultSafetyModalProps);
  const [meterModalProps, setMeterModalProps] = useState(defaultMeterModalProps);
  const [assetModalProps, setAssetModalProps] = useState(defaultAssetModalProps);

  const filteredData = useSelector(selectFilteredWorkRequests);
  const isPending = useSelector(selectIsLoading);

  // Fetch meters for a specific asset
  const { mutate: fetchAssetMeters, isPending: isMetersLoading } = useMutation({
    mutationFn: async (id) => {
      return await getAssetMeters(id);
    },
    onSuccess: (res) => {
      setMeterModalProps((prev) => ({ ...prev, meters: res.meters }));
    }
  });

  const PriorityEnum = {
    none: <Chip color="primary" skin="light" label="None" sx={{ py: 1, px: 2 }} />,
    L: <Chip color="success" skin="light" label="Low" sx={{ py: 1, px: 2 }} />,
    M: <Chip color="warning" skin="light" label="Medium" sx={{ py: 1, px: 2 }} />,
    H: <Chip color="error" skin="light" label="High" sx={{ py: 1, px: 2 }} />
  };

  // Open Safety Modal
  const handleSafetyModalOpen = (row) => {
    const parsedPrecautions = JSON.parse(row.safetyConfig.precaution);
    setSafetyModalProps({ visible: true, row, safetyPrecautions: parsedPrecautions });
  };

  // Close Safety Modal
  const handleSafetyModalClose = () => {
    setSafetyModalProps(defaultSafetyModalProps);
  };

  // Open Meter Modal
  const handleMeterModalOpen = useCallback(
    (row) => {
      fetchAssetMeters(row._id); // Always fetch meters when opening the modal
      setMeterModalProps({ visible: true, row });
    },
    [fetchAssetMeters]
  );

  // Close Meter Modal
  const handleMeterModalClose = () => {
    setMeterModalProps(defaultMeterModalProps);
  };

  // Open Asset Details Modal
  const handleAssetModalOpen = (row) => {
    setAssetModalProps({ visible: true, row });
  };

  // Close Asset Details Modal
  const handleAssetModalClose = () => {
    setAssetModalProps(defaultAssetModalProps);
  };

  // Define table columns
  const columns = useMemo(
    () => [
      {
        accessorKey: 'request_title',
        header: 'Title',
        size: 150,
        grow: true
      },
      {
        accessorFn: (row) => row.assetConfig?.assetName || row.asset_id || 'N/A',
        header: 'Asset',
        size: 180,
        grow: true
      },
      {
        accessorFn: (row) => row.locationConfig?.name || row.loc_id || 'N/A',
        header: 'Location',
        size: 180
      },
      {
        accessorKey: 'priority',
        header: 'Priority',
        size: 100,
        Cell: ({ cell }) => (
          <Box display="flex" justifyContent="center">
            {PriorityEnum[cell.getValue()] || PriorityEnum.none}
          </Box>
        ),
        sortingFn: (rowA, rowB, columnId) => {
          const priorityOrder = { H: 3, M: 2, L: 1, none: 0 };
          const priorityA = rowA.getValue(columnId);
          const priorityB = rowB.getValue(columnId);
          return priorityOrder[priorityA] - priorityOrder[priorityB];
        }
      },
      {
        accessorKey: 'request_description', // Add this!
        accessorFn: (row) => {
          const desc = row.request_description || '';
          return desc.length > 50 ? desc.slice(0, 50) + '...' : desc;
        },
        header: 'Description',
        size: 220
      },
      {
        accessorFn: (row) => row.status || row.work_request_status || 'active',
        header: 'Status',
        size: 100
      },
      {
        id: 'actions',
        header: 'Actions',
        size: 80,
        accessorFn: (row) => (
          <Box>
            <Tooltip title="View Work Request Details">
              <IconButton onClick={() => handleAssetModalOpen(row)}>
                <IconEye />
              </IconButton>
            </Tooltip>
          </Box>
        )
      }
    ],
    []
  );

  const table = useTable({
    data: filteredData,
    columns,
    enableExpandAll: false,
    enableExpanding: false,
    state: { showSkeletons: isPending },
    initialState: { density: 'compact', showGlobalFilter: true },
    enableRowActions: false,
  });

  const meterColumns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'code', header: 'Code' },
    { accessorKey: 'readingType', header: 'Reading Type' },
    { accessorKey: 'meterType', header: 'Meter Type' }
  ];

  return (
    <>
      <MaterialReactTable table={table} />
      <WorkRequestDetailsModal visible={assetModalProps.visible} onClose={handleAssetModalClose} row={assetModalProps.row} />
    </>
  );
};

export default Table;
