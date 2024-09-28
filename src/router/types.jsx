import React, { lazy } from 'react';

import { types as typesObj, type_add as type_addObj, removeLeadingSlash } from 'layouts/navigation';
import Loadable from './loadable';
const Types = Loadable(lazy(() => import('pages/types')));

export const types = {
  path: typesObj.path,
  element: <Types />
};

export const type_add = {
  path: removeLeadingSlash(type_addObj.parent.path),
  children: [{ path: removeLeadingSlash(type_addObj.path), element: <div>add type</div> }]
};
