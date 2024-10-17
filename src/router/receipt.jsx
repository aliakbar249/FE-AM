import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { inventory, receipt as receiptObj, receipt_add as receipt_addObj, removeLeadingSlash } from 'layouts/navigation';

// pages
const Receipt = Loadable(lazy(() => import('pages/receipt')));
const AddReceipt = Loadable(lazy(() => import('pages/receipt/add')));

export const receipt = {
  path: removeLeadingSlash(receiptObj.path),
  element: <Receipt />
};

export const receipt_add = {
  path: removeLeadingSlash(inventory.path) + receipt_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(receipt_addObj.path), element: <AddReceipt /> },
    { path: `${removeLeadingSlash(receipt_addObj.path)}/:id`, element: <AddReceipt /> }
  ]
};
