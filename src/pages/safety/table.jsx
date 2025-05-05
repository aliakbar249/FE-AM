import React, { useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';

// @mui
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';

// @redux
import { useSelector } from 'react-redux';
import { selectSafetyData, selectSafetyLoading } from 'features/safety/safetySlice';

// @project
import Chip from 'components/mui/chip';
import Modal from 'components/mui/modal';
import { safety_add } from 'layouts/navigation';

// @icons
import { IconPencil, IconCornerDownRightDouble } from '@tabler/icons-react';

const Table = () => {
  const [modelProps, setModalProps] = useState({ visible: false, selectedPrecautionList: [] });

  // Redux selectors
  const data = useSelector(selectSafetyData);
  const isPending = useSelector(selectSafetyLoading);

  const navigate = useNavigate();

  const handleModal = (row) => {
    setModalProps({ visible: true, selectedPrecautionList: JSON.parse(row.precaution) });
  };
  const handleCloseModal = () => setModalProps({ visible: false, selectedPrecautionList: [] });

  const columns = useMemo(() => {
    const statusEnum = {
      active: <Chip skin="light" label="Active" color="success" />,
      inActive: <Chip skin="light" label="In-Active" color="error" />,
    };
    return [
      {
        accessorKey: 'name',
        header: 'Name',
        size: 150,
      },
      {
        accessorKey: 'code',
        header: 'Code',
        size: 100,
      },
      {
        accessorFn: (row) => (
          <Button size="small" onClick={() => handleModal(row)}>
            see more
          </Button>
        ),
        header: 'Precaution',
        size: 100,
      },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 150,
      },
    ];
  }, []);

  return (
    <>
      <MaterialReactTable
        data={data || []} // Ensure data is always an array
        columns={columns}
        state={{ showSkeletons: isPending }}
        enableRowActions
        renderRowActions={({ row }) => (
          <Box>
            <IconButton onClick={() => navigate(`${safety_add.parent.path + safety_add.path}/${row.original._id}`)}>
              <IconPencil />
            </IconButton>
          </Box>
        )}
      />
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