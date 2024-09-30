import { setup as setupPathObj } from 'layouts/navigation';

import { locations } from './locations';
import { assets } from './assets';
import { types } from './types';
import { status } from './status';
import { measurement } from './measurement';
import { meter } from './meter';
import { safety } from './safety';
import { supplier } from './supplier';

export const setup = {
  path: setupPathObj.path,
  children: [locations, assets, types, status, measurement, meter, safety, supplier]
};
