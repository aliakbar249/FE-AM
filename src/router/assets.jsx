import React, { lazy } from 'react';
import Loadable from './loadable';

import { assets as assetsObj, assets_add as assets_addObj, removeLeadingSlash, setup } from 'layouts/navigation';

const Assets = Loadable(lazy(() => import('pages/asset')));
const AddAssets = Loadable(lazy(() => import('pages/asset/add')));

export const assets = {
  path: removeLeadingSlash(assetsObj.path),
  element: <Assets />
};

export const assets_add = {
  path: removeLeadingSlash(setup.path) + assets_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(assets_addObj.path), element: <AddAssets /> },
    { path: `${removeLeadingSlash(assets_addObj.path)}/:id`, element: <AddAssets /> }
  ]
};
