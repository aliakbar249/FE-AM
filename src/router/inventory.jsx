import { inventory as inventoryObj } from 'layouts/navigation';
import { item } from './item';

export const inventory = {
  path: inventoryObj.path,
  children: [item]
};
