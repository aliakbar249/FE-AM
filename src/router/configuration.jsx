import { configuration as configurationPathObj } from 'layouts/navigation';

import { types } from './types';
import { status } from './status';
import { measurement } from './measurement';

export const configuration = {
  path: configurationPathObj.path,
  children: [types, status, measurement]
};
