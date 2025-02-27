import React, { useState } from 'react';
import Modal from 'components/mui/modal';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const JPDetailModal = ({ visible, onClose, row }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  if (!row) return null;

  return (
    <Modal
      open={visible}
      heading={`JP Details - #${row.jp_no}`}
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
        {/* PM Order Details */}
        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ backgroundColor: '#DEE9F4', p: 1 }}>
            <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
              Job Plan Information
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List>
              <ListItem>
                <ListItemText primary="JP Order #" secondary={row.pm_no} />
                <ListItemText primary="Title" secondary={row.pm_title} />
                {/* <ListItemText
                  primary="Assignee"
                  secondary={row.assignee.map((assignee, index) => assignee.user_name).join(', ')} // Join names with a comma
                /> */}
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>
      </Box>
    </Modal>
  );
};

export default JPDetailModal;
