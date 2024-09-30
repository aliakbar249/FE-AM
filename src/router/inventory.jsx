import { inventory as inventoryObj } from 'layouts/navigation';
import { item } from './item';
import { store } from './store';
import { receipt } from './receipt';

export const inventory = {
  path: inventoryObj.path,
  children: [item, store, receipt]
};
