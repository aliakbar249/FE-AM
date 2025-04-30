// @mui
import { useTheme } from '@mui/material';
import { useMaterialReactTable } from 'material-react-table';
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react';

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
    muiTableHeadCellProps: {
      sx: {
        paddingBlock: '10px'
      }
    },
    muiTableBodyRowProps: {
      sx: {
        backgroundColor: 'transparent',
        '&:hover': {
          // backgroundColor: `${palette.background.paper}!important`
        },
        '&:nth-of-type(odd)': {
          backgroundColor: palette.customColors.tableRowOdd,
        },
        '&:nth-of-type(even)': {
          backgroundColor: palette.customColors.tableRowEven,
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
    muiExpandButtonProps: ({ row, table }) => ({
      children: row.getIsExpanded() ? <IconChevronDown size={32} /> : <IconChevronRight size={32} />,
      sx: {
        padding: '5px', 
      }
    }),
    muiTableBodyCellProps: {
      sx: {
        paddingBlock: '6px',
        fontSize: '0.9rem',
        color: palette.text.listing,
        '& .MuiIconButton-root': {
        // color: palette.text.listing
        color: palette.primary.main
        // color: "#3972C1"
        }
      }
    },
    ...props
  });

  return table;
}

export default useTable;
