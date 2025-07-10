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
import AssetDetailsModal from './view/AssetDetailsModal';
import { selectFilteredAssets, selectAssetLoading } from 'features/asset/assetSlice';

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

  const filteredData = useSelector(selectFilteredAssets);
  const isPending = useSelector(selectAssetLoading);

  // Fetch meters for a specific asset
  const { mutate: fetchAssetMeters, isPending: isMetersLoading } = useMutation({
    mutationFn: async (id) => {
      return await getAssetMeters(id);
    },
    onSuccess: (res) => {
      setMeterModalProps((prev) => ({ ...prev, meters: res.meters }));
    },
  });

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
  const handleMeterModalOpen = useCallback((row) => {
    fetchAssetMeters(row._id); // Always fetch meters when opening the modal
    setMeterModalProps({ visible: true, row });
  }, [fetchAssetMeters]);

  // Close Meter Modal
  const handleMeterModalClose = () => {
    setMeterModalProps(defaultMeterModalProps);
  };

  // Open Asset Details Modal
  const handleAssetModalOpen = (row) => {
    const meters = row.meters || [];
    setAssetModalProps({ visible: true, row: { ...row, meters } });
  };

  // Close Asset Details Modal
  const handleAssetModalClose = () => {
    setAssetModalProps(defaultAssetModalProps);
  };

  // Define table columns
  const columns = useMemo(() => [
    { accessorKey: 'assetCode', header: 'Code', size: 110 },
    { accessorKey: 'assetName', header: 'Name', size: 140 },
    {
      accessorFn: (row) => (row?.locationConfig?.name ? row.locationConfig.name : 'N/A'),
      header: 'Location',
      size: 130,
    },
    {
      accessorFn: (row) => (row?.statusConfig?.name ? row.statusConfig.name : 'N/A'),
      header: 'Status',
      size: 130,
    },
    {
      accessorFn: (row) => (row?.typeConfig?.name ? row.typeConfig.name : 'N/A'),
      header: 'Type',
      size: 130,
    },
    {
      accessorFn: (row) => (
        <Button size="small" variant="outlined" onClick={() => handleMeterModalOpen(row)}>
          Meter
        </Button>
      ),
      header: 'Meter',
      size: 130,
    },
    {
      accessorFn: (row) =>
        row.safetyConfig?.name ? (
          <Button size="small" variant="outlined" onClick={() => handleSafetyModalOpen(row)}>
            {row.safetyConfig.name}
          </Button>
        ) : (
          'N/A'
        ),
      header: 'Safety',
      size: 130,
    },
    {
        accessorFn: (row) => (row?.criticality_score ? row.criticality_score : 'N/A'),
        header: 'Critical Score',
        size: 130
    },
    {
        accessorFn: (row) => (row?.rcm_strategy ? row.rcm_strategy : 'N/A'),
        header: 'RCM Strategy',
        size: 130
    },
    {
        accessorFn: (row) => (row?.health_score ? row.health_score : 'N/A'),
        header: 'Health Score',
        size: 130
    },
    {
      id: 'actions',
      header: 'Actions',
      size: 130,
      accessorFn: (row) => (
        <Box>
          <Tooltip title="View Asset Details">
            <IconButton onClick={() => handleAssetModalOpen(row)}>
              <IconEye />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit Asset">
            <IconButton disabled>
              <IconPencil />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ], [handleMeterModalOpen, handleSafetyModalOpen, handleAssetModalOpen]);

  const table = useTable({
    data: filteredData,
    columns,
    enableExpandAll: false,
    enableExpanding: true,
    state: { showSkeletons: isPending },
    initialState: { density: 'compact', showGlobalFilter: true },
    getSubRows: (originalRow) => originalRow.children,
    enableRowActions: false,
  });

  const meterColumns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'code', header: 'Code' },
    { accessorKey: 'readingType', header: 'Reading Type' },
    { accessorKey: 'meterType', header: 'Meter Type' },
  ];

  return (
    <>
      <MaterialReactTable table={table} />
      <Modal open={safetyModalProps.visible} heading="Precautions" onClose={handleSafetyModalClose}>
        <List>
          {safetyModalProps.safetyPrecautions.map((item) => (
            <ListItem key={item}>
              <ListItemIcon>
                <IconCornerDownRightDouble />
              </ListItemIcon>
              <ListItemText>{item}</ListItemText>
            </ListItem>
          ))}
        </List>
      </Modal>
      <Modal open={meterModalProps.visible} heading="Meter Detail" onClose={handleMeterModalClose}>
        <SimpleDataTable
          data={meterModalProps.meters || []}
          columns={meterColumns}
          loading={isMetersLoading}
        />
      </Modal>
      <AssetDetailsModal visible={assetModalProps.visible} onClose={handleAssetModalClose} row={assetModalProps.row} />
    </>
  );
};

export default Table;