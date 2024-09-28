import React, { lazy } from 'react';
import { login as loginPathObj } from 'layouts/navigation';

import Loadable from './loadable';
const Login = Loadable(lazy(() => import('pages/login')));

export const login = {
  path: loginPathObj.path,
  element: <Login />
};
