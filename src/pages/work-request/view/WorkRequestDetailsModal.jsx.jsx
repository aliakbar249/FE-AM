import React from 'react';
import Modal from 'components/mui/modal';
import { List, ListItem, ListItemText, Typography, Box } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SimpleDataTable from 'components/simple-table';

const WorkRequestDetailsModal = ({ visible, onClose, row }) => {
  if (!row) return null;

  const meterColumns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'code', header: 'Code' },
    { accessorKey: 'readingType', header: 'Reading Type' },
    { accessorKey: 'meterType', header: 'Meter Type' }
  ];

  return (
    <Modal
      open={visible}
      heading={`Work Request Details - #${row.request_title || row._id || ''}`}
      onClose={onClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Box
        sx={{
          width: '900px',
          maxWidth: '100%',
          maxHeight: '500px',
          overflowY: 'auto',
          p: 2,
          borderRadius: '16px',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
          backgroundColor: 'white'
        }}
      >
        {/* Work Request Information Section */}
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              backgroundColor: '#DEE9F4',
              p: 1
            }}
          >
            <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
              Work Request Information
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List>
              <ListItem>
                <ListItemText primary="Title" secondary={row.request_title} />
                <ListItemText primary="Asset" secondary={row.assetConfig?.assetName || row.asset_id || 'N/A'} />
                <ListItemText primary="Location" secondary={row.locationConfig?.name || row.loc_id || 'N/A'} />
                <ListItemText primary="Status" secondary={row.status || row.work_request_status || 'active'} />
                <ListItemText primary="Priority" secondary={row.priority} />
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>

        {/* Description Section */}
        {row.request_description && (
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{ backgroundColor: '#DEE9F4', p: 1 }}
            >
              <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
                Description
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-line', py: 2 }}>
                {row.request_description}
              </Typography>
            </AccordionDetails>
          </Accordion>
        )}

        {/* Precautions Section */}
        {row.safetyConfig?.precaution && (
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                backgroundColor: '#DEE9F4',
                p: 2
              }}
            >
              <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
                Safety Precautions
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List>
                {JSON.parse(row.safetyConfig.precaution).map((precaution, index) => (
                  <ListItem key={index}>
                    <ListItemText primary={precaution} />
                  </ListItem>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        )}

        {/* Meter Details Section */}
        {row.meters && row.meters.length > 0 && (
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                backgroundColor: '#e8f5e9',
                borderRadius: '8px',
                p: 1
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Meter Details
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <SimpleDataTable data={row.meters} columns={meterColumns} />
            </AccordionDetails>
          </Accordion>
        )}
      </Box>
      {/* <div>
        <h3>Meter Details</h3>
        {row?.meters && row.meters.length > 0 ? <SimpleDataTable data={row.meters} columns={meterColumns} /> : <p>No meters available</p>}
      </div> */}
    </Modal>
  );
};

export default WorkRequestDetailsModal;
