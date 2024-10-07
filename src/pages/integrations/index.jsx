import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import { styled } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

// logos
import MicrosoftDynamics from 'assets/MSDynamics.png';
import SAP from '../../assets/SAPS4HANA.jpg';
import Oracle from 'assets/OracleFusion.png';
import QB from 'assets/QB.png';

const StyledBorderedCard = styled(Card)(({ theme }) => ({
  border: '1px solid',
  borderColor: theme.palette.divider,
  boxShadow: 'none'
}));

const StyledImage = styled('img')(() => ({
  width: '15%',
  aspectRatio: 3 / 2,
  objectFit: 'contain'
}));

const services = [
  { title: 'oracle ebs suite', image: Oracle },
  { title: 'SAP', image: SAP },
  { title: 'Microsoft Dynamics', image: MicrosoftDynamics },
  { title: 'QuickBooks', image: QB }
];

const Integrations = () => {
  return (
    <Stack spacing={2}>
      <IntegrationCard
        title={services[0].title}
        image={services[0].image}
        subheader={'Those are the endpoints currently created for this organization'}
      >
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Server</TableCell>
                <TableCell>Port</TableCell>
                <TableCell>Database</TableCell>
                <TableCell>User</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell component="th" scope="row"></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </IntegrationCard>
      <IntegrationCard
        title={services[1].title}
        image={services[1].image}
        subheader={'Those are the endpoints currently created for this organization'}
      >
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Server</TableCell>
                <TableCell>Port</TableCell>
                <TableCell>Database</TableCell>
                <TableCell>User</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell component="th" scope="row"></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </IntegrationCard>
      <IntegrationCard
        title={services[2].title}
        image={services[2].image}
        subheader={'Those are the endpoints currently created for this organization'}
      >
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Server</TableCell>
                <TableCell>Port</TableCell>
                <TableCell>Database</TableCell>
                <TableCell>User</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell component="th" scope="row"></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </IntegrationCard>
      <IntegrationCard
        title={services[3].title}
        image={services[3].image}
        subheader={'Those are the endpoints currently created for this organization'}
      >
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Server</TableCell>
                <TableCell>Port</TableCell>
                <TableCell>Database</TableCell>
                <TableCell>User</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                <TableCell component="th" scope="row"></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </IntegrationCard>
    </Stack>
  );
};

export default Integrations;

const IntegrationCard = ({ image, title, subheader, children }) => {
  return (
    <StyledBorderedCard>
      <CardHeader title={<StyledImage src={image} alt={title} />} sx={{ textTransform: 'capitalize' }} subheader={subheader} />
      <CardContent>{children}</CardContent>
    </StyledBorderedCard>
  );
};
