import React, { useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';

// @mui
import { Avatar, AvatarGroup, Button, List, ListItem, ListItemIcon, ListItemText, Tooltip } from '@mui/material';

// @project
import useTable from 'hooks/useTable';
import Chip from 'components/mui/chip';
import SimpleDataTable from 'components/simple-table';
import Modal from 'components/mui/modal';
import { useWorkOrder } from './context';

// @icons
import { IconCornerDownRightDouble } from '@tabler/icons-react';

const tasksModalDefaultProps = { visible: false, row: null };
const itemsModalDefaultProps = { visible: false, row: null };

const Table = () => {
  const { filterdData, isPending } = useWorkOrder();
  const [tasksModalProps, setTasksModalProps] = useState(tasksModalDefaultProps);
  const [itemsModalProps, setItemsModalProps] = useState(itemsModalDefaultProps);

  const openTasksModal = (row) => {
    setTasksModalProps({ visible: true, row });
  };
  const closeTasksModal = () => {
    setTasksModalProps(tasksModalDefaultProps);
  };

  const openItemsModal = (row) => {
    setItemsModalProps({ visible: true, row });
  };
  const closeItemsModal = () => {
    setItemsModalProps(tasksModalDefaultProps);
  };

  const columns = useMemo(() => {
    const statusEnum = {
      onHold: <Chip color="secondary" skin="light" label="onHold" sx={{ py: 1, px: 2 }} />,
      inProgress: <Chip color="infor" skin="light" label="inProgress" sx={{ py: 1, px: 2 }} />,
      pending: <Chip color="warning" skin="light" label="pending" sx={{ py: 1, px: 2 }} />,
      completed: <Chip color="success" skin="light" label="completed" sx={{ py: 1, px: 2 }} />
    };
    return [
      {
        accessorKey: 'workorder_no',
        header: 'WO #',
        size: 60
      },
      {
        accessorKey: 'title',
        header: 'Work Order Title',
        size: 150
      },
      {
        accessorKey: 'location',
        header: 'Location / Assets',
        size: 190
      },
      {
        accessorFn: (row) => row.asset_downtime + ' hour(s)',
        header: 'Down Time',
        size: 100
      },
      {
        accessorFn: (row) => (
          <AvatarGroup max={3}>
            {row.assignee.map((item) => (
              <Tooltip key={item._id} title={item.user_name}>
                <Avatar sizes={'20px'} alt={item.user_name} src="/static/images/avatar/1.jpg" />
              </Tooltip>
            ))}
          </AvatarGroup>
        ),
        header: 'Assignee(s)',
        size: 200
      },
      {
        accessorFn: (row) => (
          <Button variant="outlined" size="small" onClick={() => openItemsModal(row)}>
            Item(s)
          </Button>
        ),
        header: 'Associated Item(s)',
        size: 100
      },
      {
        accessorFn: (row) => (
          <Button variant="outlined" size="small" onClick={() => openTasksModal(row)}>
            Task(s)
          </Button>
        ),
        header: 'Associated Task(s)',
        size: 100
      },
      {
        accessorFn: (row) => statusEnum[row.status],
        header: 'Status',
        size: 100
      }
    ];
  }, []);

  const table = useTable({
    data: filterdData,
    columns,
    enableRowSelection: true,
    state: { showSkeletons: isPending }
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
    </>
  );
};

export default Table;
