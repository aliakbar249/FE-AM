import React, { useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { List, ListItem, ListItemIcon, ListItemText } from '@mui/material';

// @project
import useTable from 'hooks/useTable';
import { useLocation } from './context';
import Modal from 'components/mui/modal';
import SimpleDataTable from 'components/simple-table';

// @icons
import { IconPencil } from '@tabler/icons-react';
import { IconCornerDownRightDouble } from '@tabler/icons-react';

const defaultSafetyModalProps = { visible: false, row: null, safetyPrecautions: [] };
const defaultMeterModalProps = { visible: false, row: null, meterConfig: {} };

const Table = () => {
  const [safetyModalProps, setSafetyModalProps] = useState(defaultSafetyModalProps);
  const [meterModalProps, setMeterModalProps] = useState(defaultMeterModalProps);

  const handleSafetyModalOpen = (row) => {
    const parsedPrecautions = JSON.parse(row.safetyConfig.precaution);
    setSafetyModalProps({ visible: true, row, safetyPrecautions: parsedPrecautions });
  };
  const handleSafetyModalClose = () => {
    setSafetyModalProps(defaultSafetyModalProps);
  };

  const handleMeterModalOpen = (row) => {
    setMeterModalProps({ visible: true, row, meterConfig: row.meterConfig });
  };
  const handleMeterModalClose = () => {
    setMeterModalProps(defaultMeterModalProps);
  };

  const { filteredData, isPending } = useLocation();

  const columns = useMemo(() => {
    return [
      {
        accessorKey: 'code',
        header: 'Code',
        size: 100
      },
      {
        accessorKey: 'name',
        header: 'Name',
        size: 140
      },
      {
        accessorFn: (row) => (row?.typeConfig?.name ? row.typeConfig.name : 'N/A'),
        header: 'Type',
        size: 100
      },
      {
        accessorKey: 'locAddress',
        header: 'Address',
        size: 200
      },
      {
        accessorKey: 'locStatusVal',
        header: 'Status',
        size: 120
      },
      {
        accessorFn: (row) => {
          return row?.meterConfig?.name ? (
            <Button size="small" variant="outlined" onClick={() => handleMeterModalOpen(row)}>
              {row?.meterConfig?.name}
            </Button>
          ) : (
            'N/A'
          );
        },
        header: 'Meter',
        size: 120
      },
      {
        accessorFn: (row) => (
          <Button size="small" variant="outlined" onClick={() => handleSafetyModalOpen(row)}>
            {row['safetyConfig'].name}
          </Button>
        ),
        header: 'Safety',
        size: 200
      }
    ];
  }, []);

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
      <Modal open={safetyModalProps.visible} heading={'Precautions'} onClose={handleSafetyModalClose} unmountOnExit>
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
      <Modal open={meterModalProps.visible} heading={'Meter Detail'} onClose={handleMeterModalClose} unmountOnExit>
        <SimpleDataTable data={[meterModalProps.meterConfig]} columns={meterColumns} showPagination={false} showSearch={false} />
      </Modal>
    </>
  );
};

export default Table;
