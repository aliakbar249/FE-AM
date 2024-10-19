import React from 'react';

// @fullcalender
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import CalendarWrapper from './calender-wrapper';

// @mui
import Box from '@mui/material/Box';
import { useMediaQuery } from '@mui/material';

const events = [
  { title: 'Personal', date: '2024-10-01' },
  { title: 'Business', date: '2024-10-01' },
  { title: 'Personal', date: '2024-10-01' },
  { title: 'Holiday', date: '2024-10-01' },
  { title: 'Business', date: '2024-10-02' },
  { title: 'Work order 3', date: '2024-10-05' },
  { title: 'Holiday', date: '2024-10-08' },
  { title: 'Work order 5', date: '2024-10-10' },
  { title: 'Family', date: '2024-10-12' },
  { title: 'Work order 7', date: '2024-10-15' },
  { title: 'Work order 8', date: '2024-10-18' },
  { title: 'Work order 9', date: '2024-10-20' },
  { title: 'ETC', date: '2024-10-25' }
];

const calendarsColor = {
  Personal: 'error',
  Business: 'primary',
  Family: 'warning',
  Holiday: 'success',
  ETC: 'info'
};

const blankEvent = {
  title: '',
  start: '',
  end: '',
  allDay: false,
  url: '',
  extendedProps: {
    calendar: '',
    guests: [],
    location: '',
    description: ''
  }
};

const Calender = () => {
  const mdAbove = useMediaQuery((theme) => theme.breakpoints.up('md'));
  function handleSelectEvent(info) {
    console.log(info);
  }
  const calenderOptions = {
    events,
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin],
    dateClick(info) {
      const ev = { ...blankEvent };
      ev.start = info.date;
      ev.end = info.date;
      ev.allDay = true;

      handleSelectEvent(ev);
    },
    dayMaxEvents: 2,
    eventClick({ event: clickedEvent }) {
      handleSelectEvent(clickedEvent);
    },
    eventClassNames({ event: calendarEvent }) {
      const colorName = calendarsColor[calendarEvent._def.title] ?? 'secondary';
      return [`bg-${colorName}`];
    }
  };

  return (
    <CalendarWrapper
      className="app-calendar"
      sx={{
        boxShadow: 6
      }}
    >
      <Box
        sx={{
          padding: 5,
          flexGrow: 1,
          borderRadius: 1,
          paddingBottom: 0,
          boxShadow: 'none',
          backgroundColor: 'background.paper',
          ...(mdAbove ? { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 } : {})
        }}
      >
        <FullCalendar {...calenderOptions} />
      </Box>
    </CalendarWrapper>
  );
};

export default Calender;
