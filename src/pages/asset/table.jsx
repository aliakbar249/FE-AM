import React, { useCallback, useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useMutation } from '@tanstack/react-query';

// @mui
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material';

// @project
import useTable from 'hooks/useTable';
import { useAssets } from './context';
import Modal from 'components/mui/modal';
import SimpleDataTable from 'components/simple-table';

// @icons
import { IconPencil } from '@tabler/icons-react';
import { IconCornerDownRightDouble } from '@tabler/icons-react';
import { getAssetMeters } from 'services/assets';

const defaultSafetyModalProps = { visible: false, row: null, safetyPrecautions: [] };
const defaultMeterModalProps = { visible: false, row: null, meters: [] };

const Table = () => {
  const [safetyModalProps, setSafetyModalProps] = useState(defaultSafetyModalProps);
  const [meterModalProps, setMeterModalProps] = useState(defaultMeterModalProps);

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

  const handleMeterModalOpen = useCallback(
    (row) => {
      fetchAssetMeters(row._id);
      setMeterModalProps({ visible: true, row });
    },
    [fetchAssetMeters, setMeterModalProps]
  );

  const handleMeterModalClose = () => {
    setMeterModalProps(defaultMeterModalProps);
  };

  const { filteredData, isPending } = useAssets();

  const columns = useMemo(() => {
    return [
      {
        accessorKey: 'assetCode',
        header: 'Code',
        size: 100
      },
      {
        accessorKey: 'assetName',
        header: 'Name',
        size: 140
      },
      {
        accessorKey: 'locationConfig.name',
        header: 'Location',
        size: 200
      },
      {
        accessorKey: 'statusConfig.name',
        header: 'Status',
        size: 120
      },
      {
        accessorFn: (row) => {
          return row?.typeConfig?.name ? row?.typeConfig?.name : 'N/A';
        },
        header: 'Type',
        size: 120
      },
      {
        accessorFn: (row) => (
          <Button size="small" variant="outlined" onClick={() => handleMeterModalOpen(row)}>
            meter
          </Button>
        ),
        header: 'Meter',
        size: 120
      },
      {
        accessorFn: (row) => {
          return row['safetyConfig']?.name ? (
            <Button size="small" variant="outlined" onClick={() => handleSafetyModalOpen(row)}>
              {row['safetyConfig']?.name}
            </Button>
          ) : (
            'N/A'
          );
        },
        header: 'Safety',
        size: 200
      }
    ];
  }, [handleMeterModalOpen]);

  const table = useTable({
    data: filteredData,
    columns,
    enableExpandAll: false,
    enableExpanding: true,
    state: { showSkeletons: isPending },
    initialState: { density: 'compact', showGlobalFilter: true },
    getSubRows: (originalRow) => originalRow.children,
    enableRowActions: true,
    renderRowActions: () => {
      return (
        <Box>
          <IconButton disabled>
            <IconPencil />
          </IconButton>
        </Box>
      );
    }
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
      <Modal open={safetyModalProps.visible} heading={'Precautions'} onClose={handleSafetyModalClose}>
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
      <Modal open={meterModalProps.visible} heading={'Meter Detail'} onClose={handleMeterModalClose}>
        <SimpleDataTable
          data={meterModalProps.meters}
          columns={meterColumns}
          // showPagination={false}
          // showSearch={false}
          loading={isMetersLoading}
        />
      </Modal>
    </>
  );
};

export default Table;
