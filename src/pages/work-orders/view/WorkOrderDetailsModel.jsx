import React from 'react';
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
import { Padding } from '@mui/icons-material';

const WorkOrderDetailsModal = ({ visible, onClose, row }) => {
  if (!row) return null;

  return (
    <Modal
      open={visible}
      heading={`Work Order Details - #${row.workorder_no}`}
      onClose={onClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
        // backgroundColor: "red",
      }}
    >
      <Box
        sx={{
          width: '900px',
          width: '100%',
          maxWidth: '100%',
          maxHeight: '500px',
          overflowY: 'auto',
          // p: 2,
          // borderRadius: '16px',
          // boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
          // backgroundColor: 'red'
          p: 0, // ✅ Ensure no padding
          m: 0 // ✅ Ensure no margin
        }}
      >
        {/* Work Order Details Section */}
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              // backgroundColor: '#DEE9F4',
              // borderRadius: '2px',
              width: '100%',
              fontSize: '18px',
              p: 1,
              '&.Mui-expanded': {
                color: '#3972C1'
                // bgcolor: "#EDF3F9"
              }

              // p: 1
            }}
          >
            <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
              Work Order Information
            </Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              bgcolor: '#EDF3F9',
              borderBottomRightRadius: '12px',
              borderBottomLeftRadius: '12px',
              borderTop: '1px solid #999'
            }}
          >
            <List>
              <ListItem>
                <ListItemText primary="Work Order #" secondary={row.workorder_no} />
                <ListItemText primary="Title" secondary={row.title} />
                <ListItemText primary="Status" secondary={row.status} />
                <ListItemText primary="Priority" secondary={row.priority} />
                <ListItemText primary="Down Time" secondary={`${row.asset_downtime} hour(s)`} />
                <ListItemText
                  primary="Assignee"
                  secondary={row.assignee.map((assignee, index) => assignee.user_name).join(', ')} // Join names with a comma
                />
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>

        <>
          {/* Location Information */}
          {row.loc_code && (
            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  // backgroundColor: '#DEE9F4',
                  width: '100%',
                  fontSize: '18px',
                  p: 1,
                  '&.Mui-expanded': {
                    color: '#3972C1',
                    bgcolor: '#EDF3F9'
                  }
                }}
              >
                <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
                  Location Information
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  <ListItem>
                    <ListItemText primary={`Name: ${row.asset_or_location_name}`} secondary={`Code: ${row.loc_code}`} />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
          )}

          {/* Asset Information */}
          {row.asset_code && (
            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  // backgroundColor: '#DEE9F4',
                  width: '100%',
                  fontSize: '18px',
                  p: 1,
                  '&.Mui-expanded': {
                    color: '#3972C1',
                    bgcolor: '#EDF3F9'
                  }
                }}
              >
                <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
                  Asset Information
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  <ListItem>
                    <ListItemText primary={`Name: ${row.asset_or_location_name}`} secondary={`Code: ${row.asset_code}`} />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
          )}
        </>

        {/* Task Details Section */}
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              // backgroundColor: '#DEE9F4',
              // borderRadius: '2px',
              width: '100%',
              fontSize: '18px',
              p: 1,
              '&.Mui-expanded': {
                color: '#3972C1',
                bgcolor: '#EDF3F9'
              }
            }}
          >
            <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
              Associated Tasks
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {row.task_detail && row.task_detail.length > 0 ? (
              <List>
                {row.task_detail.map((task, index) => (
                  <ListItem key={task._id}>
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
              // backgroundColor: '#DEE9F4',
              // borderRadius: '2px',
              width: '100%',
              fontSize: '18px',
              p: 1,
              '&.Mui-expanded': {
                color: '#3972C1',
                bgcolor: '#EDF3F9'
              }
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

export default WorkOrderDetailsModal;
