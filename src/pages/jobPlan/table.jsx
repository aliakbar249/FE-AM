import React, { useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';

// @redux
import { useSelector } from 'react-redux';
import { selectJobPlanData, selectJobPlanLoading } from 'features/jobPlan/jobPlanSlice';

// @project
import useTable from 'hooks/useTable';
import { getUserDate } from 'utils/date-formatter';
import JPDetailModal from './view/JobPlanDetailsModal';

const Table = () => {
  const data = useSelector(selectJobPlanData);
  const isPending = useSelector(selectJobPlanLoading);
  const [selectedRow, setSelectedRow] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleViewClick = (row) => {
    console.log('Selected Row Data:', row);
    setSelectedRow(row);
    setModalVisible(true);
  };

  const columns = useMemo(() => {
    return [
      {
        accessorKey: 'jp_no',
        header: 'ID #',
        size: 60,
      },
      {
        accessorKey: 'jp_title',
        header: 'Title',
        size: 150,
      },
      {
        accessorFn: (row) => getUserDate(row.createdDate),
        header: 'Created Date',
        size: 100,
      },
      {
        accessorKey: 'actions',
        header: 'Action',
        size: 60,
        Cell: ({ row }) => (
          <IconButton onClick={() => handleViewClick(row.original)} color="primary" size="small">
            <VisibilityIcon />
          </IconButton>
        ),
      },
    ];
  }, []);

  const table = useTable({
    data: data || [], // Ensure data is always an array
    columns,
    state: { showSkeletons: isPending },
  });

  return (
    <>
      <MaterialReactTable table={table} />
      {selectedRow && <JPDetailModal visible={modalVisible} onClose={() => setModalVisible(false)} row={selectedRow} />}
    </>
  );
};

export default Table;