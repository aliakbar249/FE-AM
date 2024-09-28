import React, { useMemo } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

// @project
import useTable from 'hooks/useTable';

const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateRandomCustomers = () => {
  const customers = [];
  const customerCount = getRandomInt(1, 5); // Random number of customers (1-5)
  for (let i = 0; i < customerCount; i++) {
    customers.push(`Customer ${String.fromCharCode(65 + i)}`); // Customer A, B, C, etc.
  }
  return customers;
};

const generateRandomVendors = () => {
  const vendors = [];
  const vendorCount = getRandomInt(1, 5); // Random number of vendors (1-5)
  for (let i = 0; i < vendorCount; i++) {
    vendors.push(`Vendor ${String.fromCharCode(65 + i)}`); // Vendor A, B, C, etc.
  }
  return vendors;
};

const generateRecords = (numRecords) => {
  const records = [];
  for (let i = 0; i < numRecords; i++) {
    const subRows = [];
    const subRowCount = getRandomInt(1, 10); // Random number of subRows (1-10)

    for (let j = 0; j < subRowCount; j++) {
      subRows.push({
        name: `COLABS SubRow ${j + 1}`,
        location: `Location SubRow ${j + 1}`,
        workers: getRandomInt(1, 20), // Random number of workers (1-20)
        teamName: `Team SubRow ${j + 1}`,
        customers: generateRandomCustomers(),
        vendors: generateRandomVendors(),
        dateCreated: new Date().toLocaleString()
      });
    }

    records.push({
      name: `COLABS ${i + 1}`,
      location: `Location ${i + 1}`,
      workers: getRandomInt(1, 20), // Random number of workers (1-20)
      teamName: `Team ${i + 1}`,
      customers: generateRandomCustomers(),
      vendors: generateRandomVendors(),
      dateCreated: new Date().toLocaleString(),
      subRows: subRows // Add the single level of subRows here
    });
  }
  return records;
};

const data = generateRecords(40);
console.log(data);

const Table = () => {
  const columns = useMemo(() => {
    return [
      {
        accessorKey: 'name',
        header: 'Name',
        size: 140
      },
      {
        accessorKey: 'location',
        header: 'Location',
        size: 150
      },
      {
        accessorKey: 'workers',
        header: 'Workers',
        size: 100
      },
      {
        accessorKey: 'teamName',
        header: 'Team',
        size: 150
      },
      {
        accessorFn: (row) => (
          <AvatarGroup>
            {row.customers.map((customer) => (
              <Avatar key={customer} />
            ))}
          </AvatarGroup>
        ),
        header: 'Customers',
        size: 150
      },
      {
        accessorFn: (row) => (
          <AvatarGroup>
            {row.vendors.map((vendor) => (
              <Avatar key={vendor} />
            ))}
          </AvatarGroup>
        ),
        header: 'Vendors',
        size: 150
      },
      {
        accessorKey: 'dateCreated',
        header: 'Date Created',
        size: 140
      }
    ];
  }, []);

  const table = useTable({
    data,
    columns,
    enableRowSelection: true,
    enableExpanding: true,
    getSubRows: (originalRow) => originalRow.subRows
  });
  return <MaterialReactTable table={table} />;
};

export default Table;
