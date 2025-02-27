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
                <ListItemText primary="JP No#" secondary={row.jp_no} />
                <ListItemText primary="Title" secondary={row.jp_title} />
                <ListItemText primary="Assignee" secondary={row.assignees.map((assignee, index) => assignee.user_name).join(', ')} />
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>

        {/* Task Details Section */}
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              backgroundColor: '#DEE9F4',
              borderRadius: '2px',
              p: 1
            }}
          >
            <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
              Associated Tasks
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {row.procedures && row.procedures.length > 0 ? (
              <List>
                {row.procedures.map((task, index) => (
                  <ListItem key={task.task}>
                    <ListItemText primary={`${index + 1}. ${task.task}`} />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" sx={{ color: 'gray' }}>
                No tasks associated with this work order.
              </Typography>
            )}
          </AccordionDetails>
        </Accordion>

        {/* Item Details Section */}
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              backgroundColor: '#DEE9F4',
              borderRadius: '2px',
              p: 1
            }}
          >
            <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
              Associated Items
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {row.items && row.items.length > 0 ? (
              <List>
                {row.items.map((item, index) => (
                  <ListItem key={item.item_name}>
                    <ListItemText
                      primary={`${index + 1}. Item: ${item.item_name}`}
                      secondary={`Requested Quantity: ${item.request_qty} | Issued Quantity: ${item.issueQty ?? 'N/A'}`}
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" sx={{ color: 'gray' }}>
                No items associated with this work order.
              </Typography>
            )}
          </AccordionDetails>
        </Accordion>
      </Box>
    </Modal>
  );
};

export default JPDetailModal;
