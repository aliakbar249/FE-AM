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
    initialState: {
      showGlobalFilter: true
    },
    positionGlobalFilter: 'left',
    muiSkeletonProps: {
      animation: 'wave',
      sx: {}
    },
    displayColumnDefOptions: {
      'mrt-row-actions': {
        // header: 'Change Account Settings',
        size: 140,
        grow: true
      },
      'mrt-row-expand': {
        size: 50
      },
      'mrt-row-select': {
        size: 50
      }
    },
    positionToolbarAlertBanner: 'bottom',
    enableFullScreenToggle: false,
    muiTableContainerProps: {
      sx: {
        '& .MuiBox-root': {
          backgroundColor: 'transparent'
        }
      }
    },
    muiTablePaperProps: {
      elevation: 0,
      sx: {
        backgroundColor: 'transparent'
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
          // backgroundColor: `${palette.background.paper}!important`
          backgroundColor: 'gray'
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
    ...props
  });

  return table;
}

export default useTable;
