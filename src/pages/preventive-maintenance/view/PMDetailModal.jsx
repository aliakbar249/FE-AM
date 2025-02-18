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
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CalendarComponent from '../../../components/calender/CalendarComponent';

const PMDetailModal = ({ visible, onClose, row }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  if (!row) return null;

  return (
    <Modal
      open={visible}
      heading={`PM Details - #${row.pm_no}`}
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
              Preventive Maintenance Information
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List>
              <ListItem>
                <ListItemText primary="PM Order #" secondary={row.pm_no} />
                <ListItemText primary="Title" secondary={row.pm_title} />
                <ListItemText primary="Priority" secondary={row.priority} />
                <ListItemText
                  primary="Assignee"
                  secondary={row.assignee.map((assignee, index) => assignee.user_name).join(', ')} // Join names with a comma
                />
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>

        {/* Scheduling & Recurring */}
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ backgroundColor: '#DEE9F4', p: 1 }}>
            <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
              Scheduling & Recurring
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List>
              <ListItem>
                <ListItemText primary="Recurring Type" secondary={row.recurring_type || 'No Repeat'} />
                <ListItemText primary="Start Date" secondary={row.start_date ? new Date(row.start_date).toLocaleDateString() : 'N/A'} />
                <ListItemText primary="End Date" secondary={row.end_date ? new Date(row.end_date).toLocaleDateString() : 'N/A'} />
                <CalendarTodayIcon sx={{ cursor: 'pointer', color: 'primary.main' }} onClick={() => setShowCalendar(!showCalendar)} />
              </ListItem>
              {showCalendar && (
                <Box sx={{ mt: 2, width: '100%' }}>
                  <CalendarComponent data={[row]} />
                </Box>
              )}
            </List>
          </AccordionDetails>
        </Accordion>

        {/* Location Information */}
        {row.location_assets && row.location_assets.filter((asset) => asset.workorder_against_asset_or_location === '1').length > 0 && (
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ backgroundColor: '#DEE9F4', p: 1 }}>
              <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
                Location Information
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List>
                {row.location_assets &&
                  row.location_assets
                    .filter((asset) => asset.workorder_against_asset_or_location === '1')
                    .map((location, index) => (
                      <ListItem key={location.asset_or_location_id}>
                        <ListItemText
                          primary={`${index + 1}. ${location.name} #${location.code}`}
                          secondary={location.asset_downtime > 0 ? `Downtime: ${location.asset_downtime} hrs` : null}
                        />
                      </ListItem>
                    ))}
              </List>
            </AccordionDetails>
          </Accordion>
        )}

        {/* Asset Information */}
        {row.location_assets && row.location_assets.filter((asset) => asset.workorder_against_asset_or_location === '0').length > 0 && (
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ backgroundColor: '#DEE9F4', p: 1 }}>
              <Typography variant="h7" sx={{ fontWeight: 'bold' }}>
                Asset Information
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List>
                {row.location_assets &&
                  row.location_assets
                    .filter((asset) => asset.workorder_against_asset_or_location === '0')
                    .map((asset, index) => (
                      <ListItem key={asset.asset_or_location_id}>
                        <ListItemText
                          primary={`${index + 1}. ${asset.name} #${asset.code}`}
                          secondary={asset.asset_downtime > 0 ? `Downtime: ${asset.asset_downtime} hrs` : null}
                        />
                      </ListItem>
                    ))}
              </List>
            </AccordionDetails>
          </Accordion>
        )}
      </Box>
    </Modal>
  );
};

export default PMDetailModal;
