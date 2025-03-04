// import React, { lazy } from 'react';

// // @project
// import Loadable from './loadable';
// import { jobplan as jobplanObj } from 'layouts/navigation';

// // pages
// const JobPlan = Loadable(lazy(() => import('pages/jobPlan/JobPlan')));

// export const jobPlan = {
//   path: jobplanObj.path,
//   element: <JobPlan />
// };

import React, { lazy } from 'react';

import { jobplan as jobplanObj, jobplan_add as jobplan_addObj, removeLeadingSlash } from 'layouts/navigation';
import Loadable from './loadable';
const JobPlans = Loadable(lazy(() => import('pages/jobPlan')));
const AddjobPlan = Loadable(lazy(() => import('pages/jobPlan/add')));

export const jobplan = {
  path: jobplanObj.path,
  element: <JobPlans />
};

export const jobplan_add = {
  path: removeLeadingSlash(jobplan_addObj.parent.path),
  children: [
    { path: removeLeadingSlash(jobplan_addObj.path), element: <AddjobPlan /> },
    { path: `${removeLeadingSlash(jobplan_addObj.path)}/:id`, element: <AddjobPlan /> }
  ]
};
