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

  const { data: filteredData = [], loading: isPending } = useSelector((state) => state.asset);

  const { mutate: fetchAssetMeters, isPending: isMetersLoading } = useMutation({
    mutationFn: async (id) => {
      return await getAssetMeters(id);
    },
    onSuccess: (res) => {
      setMeterModalProps((prev) => ({ ...prev, meters: res.meters }));
    }
  });

  const handleSafetyModalOpen = (row) => {
    const parsedPrecautions = JSON.parse(row.safetyConfig.precaution);
    setSafetyModalProps({ visible: true, row, safetyPrecautions: parsedPrecautions });
  };

  const handleSafetyModalClose = () => {
    setSafetyModalProps(defaultSafetyModalProps);
  };

  const handleMeterModalOpen = useCallback((row) => {
    fetchAssetMeters(row._id);
    setMeterModalProps({ visible: true, row });
  }, [fetchAssetMeters]);

  const handleMeterModalClose = () => {
    setMeterModalProps(defaultMeterModalProps);
  };

  const handleAssetModalOpen = (row) => {
    const meters = row.meters || [];
    setAssetModalProps({ visible: true, row: { ...row, meters } });
  };

  const handleAssetModalClose = () => {
    setAssetModalProps(defaultAssetModalProps);
  };

  const columns = useMemo(() => [
    { accessorKey: 'assetCode', header: 'Code', size: 100 },
    { accessorKey: 'assetName', header: 'Name', size: 140 },
    { accessorKey: 'locationConfig.name', header: 'Location', size: 200 },
    { accessorKey: 'statusConfig.name', header: 'Status', size: 120 },
    {
      accessorFn: (row) => (row?.typeConfig?.name ? row.typeConfig.name : 'N/A'),
      header: 'Type',
      size: 120
    },
    {
      accessorFn: (row) => (
        <Button size="small" variant="outlined" onClick={() => handleMeterModalOpen(row)}>
          Meter
        </Button>
      ),
      header: 'Meter',
      size: 120
    },
    {
      accessorFn: (row) =>
        row.safetyConfig?.name ? (
          <Button size="small" variant="outlined" onClick={() => handleSafetyModalOpen(row)}>
            {row.safetyConfig.name}
          </Button>
        ),
        header: 'Meter',
        size: 120
      },
      {
        accessorFn: (row) =>
          row['safetyConfig']?.name ? (
            <Button size="small" variant="outlined" onClick={() => handleSafetyModalOpen(row)}>
              {row['safetyConfig']?.name}
            </Button>
          ) : (
            'N/A'
          ),
        header: 'Safety',
        size: 200
      },
      {
        id: 'actions',
        header: 'Actions',
        size: 120,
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
        )
      }
    ];
  }, [handleMeterModalOpen, handleSafetyModalOpen, handleAssetModalOpen]);
        ) : 'N/A',
      header: 'Safety',
      size: 200
    },
    {
      id: 'actions',
      header: 'Actions',
      size: 120,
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
    enableRowActions: false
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
        <SimpleDataTable data={meterModalProps.meters} columns={meterColumns} loading={isMetersLoading} />
      </Modal>
      <AssetDetailsModal visible={assetModalProps.visible} onClose={handleAssetModalClose} row={assetModalProps.row} />
    </>
  );
};

export default Table;
