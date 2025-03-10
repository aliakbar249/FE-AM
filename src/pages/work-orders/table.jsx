import React, { useMemo, useState } from 'react';
import { MaterialReactTable, MRT_ShowHideColumnsButton, MRT_ToggleFullScreenButton, MRT_ToggleFiltersButton } from 'material-react-table';

// @mui
// import Avatar from '@mui/material/Avatar';
// import AvatarGroup from '@mui/material/AvatarGroup';
// import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import VisibilityIcon from '@mui/icons-material/Visibility';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import SimpleDataTable from 'components/simple-table';
import Modal from 'components/mui/modal';
import { useWorkOrder } from './context';
import WorkOrderDetailsModal from './view/WorkOrderDetailsModel';

// @icons
import { IconCornerDownRightDouble, IconCalendarMonth, IconEye } from '@tabler/icons-react';

const tasksModalDefaultProps = { visible: false, row: null };
const itemsModalDefaultProps = { visible: false, row: null };

const Table = () => {
  const { filterdData, isPending, setViewType, viewEnum } = useWorkOrder();
  const [tasksModalProps, setTasksModalProps] = useState(tasksModalDefaultProps);
  const [itemsModalProps, setItemsModalProps] = useState(itemsModalDefaultProps);

  const [detailsModalProps, setDetailsModalProps] = useState({ visible: false, row: null });

  const openDetailsModal = (row) => setDetailsModalProps({ visible: true, row });
  const closeDetailsModal = () => setDetailsModalProps({ visible: false, row: null });

  // const openTasksModal = (row) => {
  //   setTasksModalProps({ visible: true, row });
  // };
  const closeTasksModal = () => {
    setTasksModalProps(tasksModalDefaultProps);
  };

  // const openItemsModal = (row) => {
  //   setItemsModalProps({ visible: true, row });
  // };
  const closeItemsModal = () => {
    setItemsModalProps(tasksModalDefaultProps);
  };

  const columns = useMemo(() => {
    const statusEnum = {
      onHold: <Chip color="secondary" skin="light" label="On Hold" sx={{ py: 1, px: 2 }} />,
      inProgress: <Chip color="infor" skin="light" label="In Progress" sx={{ py: 1, px: 2 }} />,
      pending: <Chip color="warning" skin="light" label="Pending" sx={{ py: 1, px: 2 }} />,
      completed: <Chip color="success" skin="light" label="Completed" sx={{ py: 1, px: 2 }} />
    };
    const PriorityEnum = {
      none: <Chip color="primary" skin="light" label="None" sx={{ py: 1, px: 2 }} />,
      L: <Chip color="success" skin="light" label="Low" sx={{ py: 1, px: 2 }} />,
      M: <Chip color="warning" skin="light" label="Medium" sx={{ py: 1, px: 2 }} />,
      H: <Chip color="error" skin="light" label="High" sx={{ py: 1, px: 2 }} />
    };
    return [
      {
        accessorKey: 'workorder_no',
        header: 'WO #',
        size: 60
      },
      // {
      //   accessorKey: 'title',
      //   header: 'Work Order Title',
      //   size: 220
      // },
      {
        accessorFn: (row) => {
          const assetDisplay = row.asset_code ? `${row.asset_or_location_name} (#AC: ${row.asset_code})` : row.asset_or_location_name;

          const locationDisplay = row.loc_code ? `(#LC: ${row.loc_code})` : '';

          // If both asset and location are available, concatenate them
          return `${assetDisplay}${locationDisplay ? `  ${locationDisplay}` : ''}`;
        },
        header: 'Location / Assets',
        size: 190
      },
      {
        accessorFn: (row) => row.asset_downtime + ' hour(s)',
        header: 'Down Time',
        size: 100
      },
      {
        accessorFn: (row) => PriorityEnum[row.priority],
        header: 'Priority',
        size: 100
      },
      // {
      //   accessorFn: (row) => (
      //     <AvatarGroup max={3}>
      //       {row.assignee.map((item) => (
      //         <Tooltip key={item._id} title={item.user_name}>
      //           <Avatar sizes={'small'} alt={item.user_name} src="/static/images/avatar/1.jpg" />
      //         </Tooltip>
      //       ))}
      //     </AvatarGroup>
      //   ),
      //   header: 'Assignee(s)',
      //   size: 200
      // },
      // {
      //   accessorFn: (row) => (
      //     <Button variant="outlined" size="small" onClick={() => openItemsModal(row)}>
      //       Item(s)
      //     </Button>
      //   ),
      //   header: 'Associated Item(s)',
      //   size: 100
      // },
      // {
      //   accessorFn: (row) => (
      //     <Button variant="outlined" size="small" onClick={() => openTasksModal(row)}>
      //       Task(s)
      //     </Button>
      //   ),
      //   header: 'Associated Task(s)',
      //   size: 100
      // },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 100
      },
      {
        accessorFn: (row) => (
          <Tooltip title="View Work Order Details">
            <IconButton onClick={() => openDetailsModal(row)} color="primary" size="small">
              <VisibilityIcon />
            </IconButton>
          </Tooltip>
        ),
        header: 'Action',
        size: 80
      }
    ];
  }, []);

  const table = useTable({
    data: filterdData,
    columns,
    state: { showSkeletons: isPending },
    renderToolbarInternalActions: ({ table }) => (
      <>
        <Tooltip title="Toggle calender view">
          <IconButton onClick={() => setViewType(viewEnum.calender)}>
            <IconCalendarMonth />
          </IconButton>
        </Tooltip>
        <MRT_ToggleFiltersButton table={table} />
        <MRT_ShowHideColumnsButton table={table} />
        <MRT_ToggleFullScreenButton table={table} />
      </>
    )
  });
  return (
    <>
      <MaterialReactTable table={table} />
      <Modal open={tasksModalProps.visible} heading={'Associated Tasks'} onClose={closeTasksModal}>
        <List>
          {tasksModalProps?.row?.task_detail?.map((task) => (
            <ListItem key={task._id}>
              <ListItemIcon>
                <IconCornerDownRightDouble />
              </ListItemIcon>
              <ListItemText>{task.task}</ListItemText>
            </ListItem>
          ))}
        </List>
      </Modal>
      <Modal open={itemsModalProps.visible} heading={'Associated Items'} onClose={closeItemsModal}>
        <SimpleDataTable
          data={itemsModalProps?.row?.items}
          columns={[
            { accessorKey: 'item_name', header: 'Name' },
            { accessorKey: 'request_qty', header: 'Requested Quantity' },
            { accessKey: 'issueQty', header: 'Issued Quantity' }
          ]}
        />
      </Modal>
      <WorkOrderDetailsModal visible={detailsModalProps.visible} row={detailsModalProps.row} onClose={closeDetailsModal} />
    </>
  );
};

export default Table;
