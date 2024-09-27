import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateRandomID = () => getRandomInt(1000000, 9999999); // Random ID

const generateRecords = (numRecords) => {
  const records = [];
  const itemNames = [
    'Machined Metal Parts',
    'Plastic Components',
    'Rubber Seals',
    'Electrical Connectors',
    'Welded Assemblies',
    'Hydraulic Cylinders',
    'Fasteners',
    'Bearing Housings',
    'Sheet Metal Fabrications',
    'Cast Iron Parts'
  ];
  const descriptions = [
    'In excellent condition.',
    'Minor wear and tear.',
    'Fully functional and ready to use.',
    'Requires calibration.',
    'In the used machine tool...',
    'Ideal for custom applications.',
    'High-quality material.',
    'A few scratches on the surface.',
    'Good for replacement.',
    'New stock available.'
  ];
  const categories = ['Plastics Processing', 'Metal Fabrication', 'Assembly Parts', 'Machinery Components', 'Industrial Supplies'];
  const priorities = ['Low', 'Medium', 'High'];

  for (let i = 0; i < numRecords; i++) {
    records.push({
      name: itemNames[getRandomInt(0, itemNames.length - 1)],
      id: generateRandomID(),
      create_date: new Date(Date.now() - getRandomInt(0, 1000 * 60 * 60 * 24 * 30)).toLocaleDateString(), // Random date within the last 30 days
      team: `Team ${String.fromCharCode(65 + getRandomInt(0, 3))}`, // Randomly Team A, B, C, or D
      location: `Warehouse ${getRandomInt(1, 5)}`, // Random warehouse number
      description: descriptions[getRandomInt(0, descriptions.length - 1)],
      category: categories[getRandomInt(0, categories.length - 1)],
      priority: priorities[getRandomInt(0, priorities.length - 1)]
    });
  }
  return records;
};

const data = generateRecords(40);
console.log(data);

const Table = () => {
  const columns = useMemo(() => {
    const statusEnum = {
      High: <Chip label="High" color="error" skin="light" />,
      Medium: <Chip label="Medium" color="warning" skin="light" />,
      Low: <Chip label="Low" color="info" skin="light" />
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
        accessorKey: 'id',
        header: 'ID',
        size: 90
      },
      {
        accessorKey: 'create_date',
        header: 'Create Date',
        size: 150
      },
      {
        accessorKey: 'team',
        header: 'Team',
        size: 150
      },
      {
        accessorKey: 'location',
        header: 'Location',
        size: 150
      },
      {
        accessorKey: 'description',
        header: 'Work Description',
        size: 200
      },
      {
        accessorKey: 'category',
        header: 'Category',
        size: 200
      },
      {
        accessorFn: (row) => statusEnum[row.priority],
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
  return <MaterialReactTable table={table} />;
};

export default Table;
