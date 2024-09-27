// @mui
import { useTheme } from '@mui/material';
import { useMaterialReactTable } from 'material-react-table';

function useTable(props) {
  const { palette } = useTheme();

  const table = useMaterialReactTable({
    layoutMode: 'semantic',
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
        size: 80
      }
    },
    positionToolbarAlertBanner: 'bottom',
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
    muiTableContainerProps: {
      sx: {
        overflowX: 'auto',
        maxWidth: '100%'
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
