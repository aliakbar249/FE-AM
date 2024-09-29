import { setup as setupPathObj } from 'layouts/navigation';

import { locations } from './locations';
import { assets } from './assets';
import { inventory } from './inventory';
import { types } from './types';
import { status } from './status';
import { measurement } from './measurement';

export const setup = {
  path: setupPathObj.path,
  children: [locations, assets, inventory, types, status, measurement]
};
