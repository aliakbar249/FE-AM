import React, { useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @project
import useTable from 'hooks/useTable';
import { useSafety } from './context';
import Chip from 'components/mui/chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { safety_add, setup } from 'layouts/navigation';
import { Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';

// @icons
import { IconPencil, IconCornerDownRightDouble } from '@tabler/icons-react';
import Modal from 'components/mui/modal';

const Table = () => {
  const [modelProps, setModalProps] = useState({ visible: false, selectedPrecautionList: [] });

  const { filterdData, isPending } = useSafety();
  const navigate = useNavigate();

  const handleModal = (row) => {
    setModalProps({ visible: true, selectedPrecautionList: JSON.parse(row.precaution) });
  };
  const handleCloseModal = () => setModalProps({ visible: false, selectedPrecautionList: [] });

  const columns = useMemo(() => {
    const statusEnum = {
      active: <Chip skin="light" label="Active" color="success" />,
      inActive: <Chip skin="light" label="In-Active" color="error" />
    };
    return [
      {
        accessorKey: 'name',
        header: 'Name',
        size: 150,
        grow: true
      },
      {
        accessorKey: 'code',
        header: 'Code',
        size: 100,
        grow: true
      },
      {
        accessorFn: (row) => (
          <Button size="small" onClick={() => handleModal(row)}>
            see more
          </Button>
        ),
        header: 'Precaution',
        size: 100,
        grow: true
      },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 150,
        grow: true
      }
    ];
  }, []);

  const table = useTable({
    data: filterdData,
    columns,
    enableRowActions: true,
    renderRowActions: ({ row }) => {
      return (
        <Box>
          <IconButton onClick={() => navigate(`${setup.path + safety_add.parent.path + safety_add.path}/${row.original._id}`)}>
            <IconPencil />
          </IconButton>
        </Box>
      );
    },
    state: { showSkeletons: isPending }
  });
  return (
    <>
      <MaterialReactTable table={table} />
      <Modal onClose={handleCloseModal} open={modelProps.visible} heading={'Precautions'}>
        <List>
          {modelProps.selectedPrecautionList.map((item) => (
            <ListItem key={item}>
              <ListItemIcon>
                <IconCornerDownRightDouble />
              </ListItemIcon>
              <ListItemText sx={{ textTransform: 'capitalize' }}>{item}</ListItemText>
            </ListItem>
          ))}
        </List>
      </Modal>
    </>
  );
};

export default Table;
