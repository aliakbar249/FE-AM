import React, { useCallback, useMemo, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';

// @mui
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

// @redux
import { useSelector } from 'react-redux';
import { selectFilteredReceipts, selectReceiptLoading } from 'features/receipt/receiptSlice';

// @project
import useTable from 'hooks/useTable';
import Modal from 'components/mui/modal';
import { inventory, receipt_add } from 'layouts/navigation';
import { getitemInStores } from 'services/receipt';
import GeneralTable from 'components/simple-table';

// @icons
import { IconPencil } from '@tabler/icons-react';

const Table = () => {
  const [modelProps, setModalProps] = useState({ visible: false, row: {}, selectedItemData: [] });

  const data = useSelector(selectFilteredReceipts);
  const isPending = useSelector(selectReceiptLoading);
  const navigate = useNavigate();

  const { mutate: getItemData, isPending: isItemDataLoading } = useMutation({
    mutationFn: async (id) => {
      return getitemInStores(id);
    },
    onSuccess: (response) => {
      setModalProps((prev) => ({ ...prev, selectedItemData: response }));
    },
  });

  const handleModal = useCallback(
    (row) => {
      getItemData(row.itemId);
      setModalProps({ visible: true, row });
    },
    [getItemData]
  );

  const handleCloseModal = () => setModalProps({ visible: false, row: {} });

  const columns = useMemo(() => {
    return [
      {
        accessorKey: 'itemName',
        header: 'Item Name',
        size: 150,
        grow: true,
      },
      {
        accessorKey: 'totalQuantity',
        header: 'Total Stock',
        size: 100,
        grow: true,
      },
      {
        accessorFn: (row) => (
          <Button size="small" onClick={() => handleModal(row)} variant="outlined">
            Stores
          </Button>
        ),
        header: 'Store',
        size: 100,
      },
    ];
  }, [handleModal]);

  const table = useTable({
    data: data || [], // Ensure data is always an array
    columns,
    enableRowActions: true,
    renderRowActions: ({ row }) => {
      return (
        <Box>
          <IconButton
            disabled
            onClick={() => navigate(`${inventory.path + receipt_add.parent.path + receipt_add.path}/${row.original._id}`)}
          >
            <IconPencil />
          </IconButton>
        </Box>
      );
    },
    state: { showSkeletons: isPending },
  });

  const modelColumns = [
    { accessorKey: 'storeName', header: 'Store Name' },
    { accessorKey: 'quantity', header: 'Quantity' },
  ];

  return (
    <>
      <MaterialReactTable table={table} />
      <Modal onClose={handleCloseModal} open={modelProps.visible} heading={`${modelProps.row.itemName} in Store(s)`}>
        <GeneralTable columns={modelColumns} data={modelProps.selectedItemData} loading={isItemDataLoading} />
      </Modal>
    </>
  );
};

export default Table;