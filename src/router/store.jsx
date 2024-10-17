import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { store as storeObj, store_add as store_addObj, removeLeadingSlash, inventory } from 'layouts/navigation';

// pages
const Store = Loadable(lazy(() => import('pages/store')));
const AddStore = Loadable(lazy(() => import('pages/store/add')));

export const store = {
  path: removeLeadingSlash(storeObj.path),
  element: <Store />
};

export const store_add = {
  path: removeLeadingSlash(inventory.path) + store_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(store_addObj.path), element: <AddStore /> },
    { path: `${removeLeadingSlash(store_addObj.path)}/:id`, element: <AddStore /> }
  ]
};
