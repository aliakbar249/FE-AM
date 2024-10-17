import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { types as typesObj, type_add as type_addObj, removeLeadingSlash, configuration } from 'layouts/navigation';

// pages
const Types = Loadable(lazy(() => import('pages/types')));
const AddTypes = Loadable(lazy(() => import('pages/types/add')));

export const types = {
  path: removeLeadingSlash(typesObj.path),
  element: <Types />
};

export const type_add = {
  path: removeLeadingSlash(configuration.path) + type_addObj.parent.path,
  children: [
    { path: removeLeadingSlash(type_addObj.path), element: <AddTypes /> },
    { path: `${removeLeadingSlash(type_addObj.path)}/:id`, element: <AddTypes /> }
  ]
};
