import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { inventory, item as itemObj, item_add as item_addObj, removeLeadingSlash } from 'layouts/navigation';

// pages
const Item = Loadable(lazy(() => import('pages/item')));
const AddItem = Loadable(lazy(() => import('pages/item/add')));

export const item = {
  path: removeLeadingSlash(itemObj.path),
  element: <Item />
};

export const item_add = {
  path: removeLeadingSlash(inventory.path) + item_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(item_addObj.path), element: <AddItem /> },
    { path: `${removeLeadingSlash(item_addObj.path)}/:id`, element: <AddItem /> }
  ]
};
