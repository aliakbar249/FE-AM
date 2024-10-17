import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
// import Filters from './filters';
import { inventory, receipt_add } from 'layouts/navigation';
import ReceiptProvider from './context';
import Table from './table';

// @icon
import { IconPlus } from '@tabler/icons-react';

const Receipt = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${inventory.path + receipt_add.parent.path + receipt_add.path}`);
  };

  return (
    <ReceiptProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>Receipt</Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            New Receipt
          </Button>
        </Stack>
        <Stack mt={2}>
          <Card>
            {/* <CardHeader subheader="Filters" /> */}
            {/* <CardContent>
              <Filters />
            </CardContent> */}
            <Divider />
            <Table />
          </Card>
        </Stack>
      </div>
    </ReceiptProvider>
  );
};

export default Receipt;
