import React, { useMemo } from 'react';
import Calender from 'components/mui/calender';
import { useDispatch, useSelector } from 'react-redux';
import { setViewType, selectFilteredWorkOrders } from 'features/workOrders/workOrdersSlice'; // Make sure to add the action to change viewType

const PriorityEnum = {
  none: 'primary',
  L: 'success',
  M: 'warning',
  H: 'error'
};

const CalenderView = () => {
  const dispatch = useDispatch();
  const { isPending, viewEnum } = useSelector((state) => state.workOrders); // Access state from Redux
  const filterdData = useSelector(selectFilteredWorkOrders);

  const datedData = useMemo(() => {
    return filterdData.map((item) => ({ ...item, date: item.due_date }));
  }, [filterdData]);

  const handleListViewToggle = () => {
    dispatch(setViewType(viewEnum.list)); // Dispatch action to change view type
  };

  return (
    <Calender
      events={datedData}
      loading={isPending}
      customButtons={{
        listToggler: {
          text: 'List View',
          hint: 'Toggle list view',
          click: handleListViewToggle // Updated to dispatch action
        }
      }}
      headerToolbar={{ start: 'prev, next, title, listToggler', end: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth' }}
      eventClassNames={({ event: calendarEvent }) => `bg-${PriorityEnum[calendarEvent.extendedProps.priority]}`}
    />
  );
};

export default CalenderView;
