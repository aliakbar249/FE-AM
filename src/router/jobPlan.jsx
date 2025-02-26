import React, { lazy } from 'react';

// @project
import Loadable from './loadable';
import { jobplan as jobplanObj } from 'layouts/navigation';

// pages
const JobPlan = Loadable(lazy(() => import('pages/jobPlan/JobPlan')));

export const jobPlan = {
  path: jobplanObj.path,
  element: <JobPlan />
};
