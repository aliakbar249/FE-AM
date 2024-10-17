import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { supplier as supplierObj, supplier_add as supplier_addObj, removeLeadingSlash, setup } from 'layouts/navigation';

// pages
const Supplier = Loadable(lazy(() => import('pages/supplier')));
const AddSupplier = Loadable(lazy(() => import('pages/supplier/add')));

export const supplier = {
  path: removeLeadingSlash(supplierObj.path),
  element: <Supplier />
};

export const supplier_add = {
  path: removeLeadingSlash(setup.path) + supplier_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(supplier_addObj.path), element: <AddSupplier /> },
    { path: `${removeLeadingSlash(supplier_addObj.path)}/:id`, element: <AddSupplier /> }
  ]
};
