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
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Show from 'components/utils/show';
import { Card, CardContent } from '@mui/material';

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

const Calender = (props) => {
  function handleSelectEvent(info) {
    console.log(info);
  }
  const calenderOptions = {
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin],
    navLinks: true,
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
      <Show>
        <Show.When isTrue={props.loading}>
          <CalendarSkeleton />
        </Show.When>
        <Show.Else>
          <Box
            sx={{
              padding: 5,
              flexGrow: 1,
              borderRadius: 1,
              boxShadow: 'none',
              backgroundColor: 'background.paper'
            }}
          >
            <FullCalendar {...calenderOptions} {...props} />
          </Box>
        </Show.Else>
      </Show>
    </CalendarWrapper>
  );
};

export default Calender;

const CalendarSkeleton = () => (
  <Card sx={{ width: '100%' }}>
    <CardContent>
      <Skeleton variant="rectangular" width={'100%'} height={100} />
      <Stack height={'100%'} width={'100%'} spacing={1} mt={2}>
        {[1, 2, 4, 5, 6, 7, 8, 9, 10, 11].map((row) => (
          <Stack key={row} direction={'row'} justifyContent={'space-between'} spacing={1} sx={{ width: '100%', height: '100%' }}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <Skeleton key={item} variant="rectangular" width={'100%'} height={100} />
            ))}
          </Stack>
        ))}
      </Stack>
    </CardContent>
  </Card>
);
