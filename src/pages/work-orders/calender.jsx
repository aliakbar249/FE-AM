import React, { useMemo } from 'react';
import Calender from 'components/mui/calender';
import { useWorkOrder } from './context';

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
        myCustomButton: {
          text: 'List View',
          hint: 'Toggle list view',
          click: function () {
            setViewType(viewEnum.list);
          }
        }
      }}
      headerToolbar={{ left: 'title', right: 'today prev next myCustomButton' }}
    />
  );
};

export default CalenderView;
