import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateRandomBarcode = () => {
  return String(getRandomInt(1000000, 9999999)); // Random 7-digit barcode
};

const generateRecords = (numRecords) => {
  const records = [];
  const itemNames = [
    'Fabric rolls',
    'Sewing machine parts',
    'Electric motor',
    'Foot pedal',
    'Tension control',
    'Needles',
    'Thread',
    'Zippers',
    'Buttons',
    'Elastic bands'
  ];
  const descriptions = [
    'In excellent condition.',
    'Minor wear and tear.',
    'Like new.',
    'In the used machine tool...',
    'A few scratches on the surface.',
    'Fully functional.',
    'Needs servicing.',
    'Unused stock.',
    'High-quality material.',
    'Perfect for various applications.'
  ];
  const categories = [
    'Plastics Processing',
    'Textile Manufacturing',
    'Mechanical Parts',
    'Electrical Components',
    'Accessory Equipment',
    'Tools',
    'Raw Materials'
  ];

  for (let i = 0; i < numRecords; i++) {
    records.push({
      name: itemNames[getRandomInt(0, itemNames.length - 1)],
      model: getRandomInt(1000, 9999), // Random model number
      barcode: generateRandomBarcode(), // Random barcode
      serial_number: getRandomInt(10000000000, 99999999999), // Random serial number
      usefulLife: `${getRandomInt(1, 5)} years`, // Random useful life (1-5 years)
      location: `Warehouse ${getRandomInt(1, 5)}`, // Random warehouse
      description: descriptions[getRandomInt(0, descriptions.length - 1)],
      category: categories[getRandomInt(0, categories.length - 1)],
      status: Math.random() < 0.5 ? 'operational' : 'non-operational' // Random status
    });
  }
  return records;
};

const data = generateRecords(40);

const Table = () => {
  const columns = useMemo(() => {
    const statusEnum = {
      operational: <Chip label="operational" color="success" skin="light" />,
      'non-operational': <Chip label="Non-Operational" color="error" skin="light" />
    };
    return [
      {
        accessorFn: (row) => (
          <Stack direction={'row'} alignItems={'center'} gap={1}>
            <Avatar sx={{ borderRadius: 1 }} />
            {row.name}
          </Stack>
        ),
        header: 'Name',
        size: 180
      },
      {
        accessorKey: 'model',
        header: 'Model',
        size: 90
      },
      {
        accessorKey: 'barcode',
        header: 'Barcode',
        size: 150
      },
      {
        accessorKey: 'serial_number',
        header: 'Serial Number',
        size: 150
      },
      {
        accessorKey: 'usefulLife',
        header: 'Useful Life',
        size: 150
      },
      {
        accessorKey: 'location',
        header: 'Location',
        size: 150
      },
      {
        accessorKey: 'description',
        header: 'Description',
        size: 150
      },
      {
        accessorKey: 'category',
        header: 'Category',
        size: 200
      },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 150
      }
    ];
  }, []);

  const table = useTable({
    data,
    columns,
    enableRowSelection: true
  });
  return (
    <Box>
      <MaterialReactTable table={table} />
    </Box>
  );
};

export default Table;
