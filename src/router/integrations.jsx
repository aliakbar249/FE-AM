import React, { lazy } from 'react';
import Loadable from './loadable';

import { integrations as integrationsObj, removeLeadingSlash } from 'layouts/navigation';

const Integrations = Loadable(lazy(() => import('pages/integrations')));

export const integrations = {
  path: removeLeadingSlash(integrationsObj.path),
  element: <Integrations />
};
