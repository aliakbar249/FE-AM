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
import Chip from 'components/mui/chip';

const TechnicianAssigned = () => {
  function createData(name, work, rate, status) {
    return { name, work, rate, status };
  }

  const rows = [
    createData('Nabeel Ahmed', 8, '25', 'completed'),
    createData('Sarah Khan', 6, '20', 'in-progress'),
    createData('Ali Zafar', 7, '22', 'completed'),
    createData('Ayesha Malik', 5, '18', 'pending'),
    createData('Usman Javed', 9, '30', 'completed'),
    createData('Fatima Tariq', 4, '15', 'pending'),
    createData('Hamza Sheikh', 8, '28', 'completed'),
    createData('Bilal Akram', 0, '35', 'in-progress'),
    createData('Zainab Qureshi', 7, '27', 'completed'),
    createData('Ahmad Hassan', 6, '24', 'pending')
  ];

  const chipEnum = {
    completed: <Chip label="completed" color="success" skin="light" />,
    'in-progress': <Chip label="in-progress" color="warning" skin="light" />,
    pending: <Chip label="pending" color="error" skin="light" />
  };
  return (
    <Card>
      <CardContent>
        <Typography color="textPrimary" my={2} fontWeight={700}>
          Technician Assigned
        </Typography>
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table" size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell align="center">Effort in hours</TableCell>
                <TableCell align="right">Rate</TableCell>
                <TableCell align="right">Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.name} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="center">{row.work}</TableCell>
                  <TableCell align="right">{row.rate}/hr.</TableCell>
                  <TableCell align="right">{chipEnum[row.status]}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default TechnicianAssigned;
