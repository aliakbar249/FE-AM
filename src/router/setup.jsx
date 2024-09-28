import { setup as setupPathObj } from 'layouts/navigation';

import { locations } from './locations';
import { assets } from './assets';
import { inventory } from './inventory';

export const setup = {
  path: setupPathObj.path,
  children: [locations, assets, inventory]
};
