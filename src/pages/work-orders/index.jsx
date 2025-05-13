import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWorkOrders } from 'features/workOrders/workOrdersSlice';

import { useNavigate } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';

import { Heading } from 'components/heading';
import Table from './table';
import { work_add } from 'layouts/navigation';
import CalenderView from './calender';
import Show from 'components/utils/show';
import { IconPlus } from '@tabler/icons-react';
import Filters from './filters';

const WorkOrders = () => {
  const dispatch = useDispatch();
  const workOrders = useSelector((state) => state.workOrders.data);
  const lastGenerated = useSelector((state) => state.workOrders.lastGenerated);

  useEffect(() => {
    // Fetch data if there's no data or if we just generated a work order
    if (!workOrders || workOrders.length === 0 || lastGenerated) {
      dispatch(fetchWorkOrders());
    }
  }, [dispatch, workOrders, lastGenerated]);

  return <Children />;
};

export default WorkOrders;

function Children() {
  const navigate = useNavigate();
  const viewType = useSelector((state) => state.workOrders.viewType);
  const viewEnum = useSelector((state) => state.workOrders.viewEnum);

  const openCreateForm = () => {
    navigate(`${work_add.parent.path + work_add.path}`);
  };

  return (
    <div>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Heading>
          Work Orders{' '}
          <Show.When isTrue={false}>
            <Typography component="span" variant="subtitle1" color="primary">
              (2 of 2 Work Orders)
            </Typography>
          </Show.When>
        </Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          Work Order
        </Button>
      </Stack>

        <Filters />
      
        <Show>
          <Show.When isTrue={viewType === viewEnum.list}>
            <Card>
              <Table />
            </Card>
          </Show.When>
          <Show.Else>
            <CalenderView />
          </Show.Else>
        </Show>
    </div>
  );
}
