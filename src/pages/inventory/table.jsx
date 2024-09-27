import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @project
import useTable from 'hooks/useTable';

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateRecords = (numRecords) => {
  const records = [];
  const itemNames = [
    'Sewing machine parts',
    'Electric motor',
    'Tension control',
    'Foot pedal',
    'Needles',
    'Thread',
    'Fabric rolls',
    'Zippers',
    'Buttons',
    'Elastic bands'
  ];

  for (let i = 0; i < numRecords; i++) {
    const itemName = itemNames[getRandomInt(0, itemNames.length - 1)];
    records.push({
      name: itemName,
      SKU: `SKU${getRandomInt(100000, 999999)}`, // Random SKU
      condition: Math.random() < 0.5 ? 'Used' : 'New', // Random condition
      location: `Warehouse ${getRandomInt(1, 5)}`, // Random warehouse
      available: getRandomInt(100, 1000000), // Random available stock
      reserved: getRandomInt(0, 1000000), // Random reserved stock
      onHand: getRandomInt(1000, 10000000), // Random on-hand stock
      modified: new Date(Date.now() - getRandomInt(0, 1000 * 60 * 60 * 24 * 30)).toLocaleString() // Random date in the last 30 days
    });
  }
  return records;
};

const data = generateRecords(40);

const Table = () => {
  const columns = useMemo(() => {
    return [
      {
        accessorKey: 'name',
        header: 'Name',
        size: 140
      },
      {
        accessorKey: 'SKU',
        header: 'SKU',
        size: 90
      },
      {
        accessorKey: 'condition',
        header: 'condition',
        size: 150
      },
      {
        accessorKey: 'location',
        header: 'Location',
        size: 150
      },
      {
        accessorKey: 'available',
        header: 'available',
        size: 150
      },
      {
        accessorKey: 'reserved',
        header: 'reserved',
        size: 150
      },
      {
        accessorKey: 'onHand',
        header: 'on hand',
        size: 150
      },
      {
        accessorKey: 'modified',
        header: 'modified',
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
