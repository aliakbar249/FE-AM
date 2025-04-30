import React, { useContext, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createContext } from 'react';
import { getReceipts } from 'services/receipt';

const defaultValues = {
  rawData: [],
  filterdData: [],
  totalStockFilter: '',
  setTotalStockFilter: () => null
};
const ReceiptContext = createContext(defaultValues);

export const useReceipt = () => {
  const context = useContext(ReceiptContext);
  if (!context) {
    throw new Error('useReceipt must be used within an ReceiptProvider');
  }
  return context;
};

const ReceiptProvider = ({ children }) => {
  const [totalStockFilter, setTotalStockFilter] = useState(defaultValues.totalStockFilter);

  const response = useQuery({
    queryKey: ['receipt-list'],
    queryFn: async () => {
      return await getReceipts();
    }
  });

  const filterdData = useMemo(() => {
    if (totalStockFilter === '') return response.data;

    return response.data.filter((item) => {
      // Handle quantity range filtering
      let matchesTotalStock = true;
      if (totalStockFilter) {
        const quantity = parseInt(item.totalQuantity);

        // Handle exact quantity match
        if (totalStockFilter.startsWith('exact-')) {
          const exactValue = parseInt(totalStockFilter.split('-')[1]);
          matchesTotalStock = quantity === exactValue;
        } else {
          switch (totalStockFilter) {
            case '0-5':
              matchesTotalStock = quantity >= 0 && quantity <= 5;
              break;
            case '6-10':
              matchesTotalStock = quantity >= 6 && quantity <= 10;
              break;
            case '11-20':
              matchesTotalStock = quantity >= 11 && quantity <= 20;
              break;
            case '21-50':
              matchesTotalStock = quantity >= 21 && quantity <= 50;
              break;
            case '51-100':
              matchesTotalStock = quantity >= 51 && quantity <= 100;
              break;
            case '100+':
              matchesTotalStock = quantity >= 100;
              break;
            default:
              matchesTotalStock = true;
          }
        }
      }

      return matchesTotalStock;
    });
  }, [totalStockFilter, response.data]);

  const value = {
    totalStockFilter,
    setTotalStockFilter,
    rawData: response.data ?? [],
    filterdData: filterdData ?? [],
    ...response
  };
  return <ReceiptContext.Provider value={value}>{children}</ReceiptContext.Provider>;
};

export default ReceiptProvider;
