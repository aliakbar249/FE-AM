import {
  IconLayoutDashboard,
  IconSettings,
  IconLocation,
  IconCube,
  IconRocket,
  IconBriefcase2,
  IconBuildings,
  IconNut
} from '@tabler/icons-react';

export function removeLeadingSlash(route) {
  return route.replace(/^\/+/, '');
}

export const dashboard = {
  id: '/',
  path: '/',
  label: 'dashboard',
  icon: IconLayoutDashboard
};

export const setup = {
  id: 'setup',
  path: '/setup',
  label: 'setup',
  icon: IconSettings
};

export const location = {
  id: 'location',
  path: '/location',
  label: 'location',
  icon: IconLocation
};

export const types = {
  id: 'types',
  path: '/types',
  label: 'types',
  icon: IconNut
};

export const type_add = {
  parent: types,
  id: 'type_add',
  path: '/add',
  label: 'add type'
};

export const assets = {
  id: 'assets',
  path: '/assets',
  label: 'assets',
  icon: IconCube
};

export const inventory = {
  id: 'inventory',
  path: '/inventory',
  label: 'inventory',
  icon: IconRocket
};

export const workOrder = {
  id: 'workOrder',
  path: '/work-order',
  label: 'work order',
  icon: IconBriefcase2
};

export const preventiveMaintenance = {
  id: 'preventiveMaintenance',
  path: '/preventive-maintenance',
  label: 'Preventive Maintenance',
  icon: IconBuildings
};

export const login = {
  id: 'login',
  path: '/auth/login'
};

export const navigation = [dashboard, setup, types, location, assets, inventory, workOrder, preventiveMaintenance];
