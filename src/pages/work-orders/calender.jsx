import React, { useMemo } from 'react';

// @project
import Calender from 'components/mui/calender';
import { useWorkOrder } from './context';

const PriorityEnum = {
  none: 'primary',
  L: 'success',
  M: 'warning',
  H: 'error'
};
const CalenderView = () => {
  const { filterdData, isPending, viewEnum, setViewType } = useWorkOrder();

  const datedData = useMemo(() => {
    return filterdData.map((item) => ({ ...item, date: item.due_date }));
  }, [filterdData]);

  return (
    <Calender
      events={datedData}
      loading={isPending}
      customButtons={{
        listToggler: {
          text: 'List View',
          hint: 'Toggle list view',
          click: function () {
            setViewType(viewEnum.list);
          }
        }
      }}
      headerToolbar={{ start: 'prev, next, title, listToggler', end: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth' }}
      eventClassNames={function ({ event: calendarEvent }) {
        return `bg-${PriorityEnum[calendarEvent.extendedProps.priority]}`;
      }}
    />
  );
};

export default CalenderView;
