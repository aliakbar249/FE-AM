import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

function createData(name, count, store_room) {
  return { name, count, store_room };
}

const rows = [
  createData('Nut Bolt', 159, 'First Floor'),
  createData('Screw', 87, 'Second Floor'),
  createData('Washer', 45, 'First Floor'),
  createData('Nail', 210, 'Third Floor'),
  createData('Bracket', 32, 'Second Floor')
];

const InventoryIssuanceReq = () => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography color="textPrimary" my={2} fontWeight={700}>
          Inventory Issuance Request
        </Typography>
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table" size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell align="right">Count</TableCell>
                <TableCell align="right">Store Room</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.name} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="right">{row.count}</TableCell>
                  <TableCell align="right">{row.store_room}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default InventoryIssuanceReq;
