import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {
  fetchPreventiveMaintenance,
  selectPreventiveMaintenanceLoaded,
} from '../../features/preventive-maintenance/preventiveMaintenanceSlice';

// @mui
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';

// @project
import { Heading } from 'components/heading';
import Table from './table';
import Filters from './filters';
import { preventiveMaintenance_add } from 'layouts/navigation';
import Show from 'components/utils/show';

// @icon
import { IconPlus } from '@tabler/icons-react';

const WorkOrders = () => {
  const dispatch = useDispatch();
  const loaded = useSelector(selectPreventiveMaintenanceLoaded);

  useEffect(() => {
    if (!loaded) {
      dispatch(fetchPreventiveMaintenance());
    }
  }, [dispatch, loaded]);

  return <Children />;
};

export default WorkOrders;

function Children() {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${preventiveMaintenance_add.parent.path + preventiveMaintenance_add.path}`);
  };

  return (
    <div>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Heading>
          Preventive Maintenance
          <Show.When isTrue={false}>
            <Typography component="span" variant="subtitle1" color="primary">
              (2 of 2 Work Orders)
            </Typography>
          </Show.When>
        </Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          PM
        </Button>
      </Stack>
        <Filters />
      <Stack mt={0.5} spacing={2}>
        <Card>
          <Table />
        </Card>
      </Stack>
    </div>
  );
}
