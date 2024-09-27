import React from 'react';
// @mui
import { useTheme } from '@mui/material';
import { useMaterialReactTable, MRT_ActionMenuItem } from 'material-react-table';

// @icons
import { IconTrash, IconEdit } from '@tabler/icons-react';

function useTable(props) {
  const { palette } = useTheme();

  const table = useMaterialReactTable({
    layoutMode: 'grid',
    enableColumnActions: false,
    positionActionsColumn: 'last',
    // enableDensityToggle: false,
    // enableColumnFilters: false,
    displayColumnDefOptions: {
      'mrt-row-actions': {
        // header: 'Change Account Settings', //change header text
        size: 80
      },
      'mrt-row-expand': {
        size: 20
      }
    },
    positionToolbarAlertBanner: 'bottom',
    renderRowActionMenuItems: ({ table }) => [
      <MRT_ActionMenuItem //or just use a normal MUI MenuItem component
        icon={<IconEdit />}
        key="edit"
        label="Edit"
        onClick={() => console.info('Edit')}
        table={table}
      />,
      <MRT_ActionMenuItem icon={<IconTrash />} key="delete" label="Delete" onClick={() => console.info('Delete')} table={table} />
    ],
    enableFullScreenToggle: false,
    muiTablePaperProps: {
      elevation: 0,
      sx: {
        background: 'transparent'
      }
    },
    muiTopToolbarProps: {
      sx: {
        backgroundColor: 'transparent'
      }
    },
    muiBottomToolbarProps: {
      sx: {
        backgroundColor: 'transparent'
      }
    },
    muiTableHeadRowProps: {
      sx: {
        boxShadow: 'none'
      }
    },
    muiTableBodyRowProps: {
      sx: {
        backgroundColor: 'transparent',
        '&:hover': {
          backgroundColor: `${palette.background.paper}!important`
        }
      }
    },
    muiTableFooterRowProps: {
      sx: {
        backgroundColor: 'transparent'
      }
    },
    muiTableFooterProps: {
      sx: {
        backgroundColor: 'transparent'
      }
    },
    muiPaginationProps: {
      sx: {
        backgroundColor: 'transparent'
      }
    },
    initialState: {
      showGlobalFilter: true
    },
    positionGlobalFilter: 'left',
    ...props
  });

  return table;
}

export default useTable;
