import {
  IconLayoutDashboard,
  IconSettings,
  IconMapPin,
  IconCube,
  IconRocket,
  IconBriefcase2,
  IconBuildings,
  IconNut,
  IconSquareRotatedForbid2,
  IconRulerMeasure,
  IconGauge,
  IconShieldHalf,
  IconBuildingWarehouse,
  IconTir,
  IconSitemap,
  IconBuildingEstate,
  IconUserExclamation,
  IconBuildingCommunity,
  IconInvoice,
  IconTransformPoint,
  IconReceipt,
  IconBriefcase,
  IconChartLine,
  IconClock,
  IconMessageShare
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

export const workOrdersChartNav = {
  id: 'workOrdersChart',
  path: 'reportingcharts',
  label: 'Work Orders',
  icon: IconBriefcase
};
export const assetDownTimeChartNav = {
  id: 'assetDownTime',
  path: 'asset-down-time',
  label: 'Asset DownTime',
  icon: IconClock
};

export const Reporting = {
  id: 'Reporting',
  path: '/',
  label: 'Reporting',
  icon: IconChartLine,
  children: [workOrdersChartNav, assetDownTimeChartNav]
};

export const assets = {
  id: 'assets',
  path: '/assets',
  label: 'assets',
  icon: IconCube
};

export const assets_add = {
  parent: assets,
  id: 'assets_add',
  path: '/add',
  label: 'add location'
};

export const location = {
  id: 'location',
  path: '/location',
  label: 'location',
  icon: IconMapPin
};

export const location_add = {
  parent: location,
  id: 'location_add',
  path: '/add',
  label: 'add location'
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

export const status = {
  id: 'status',
  path: '/status',
  label: 'status',
  icon: IconSquareRotatedForbid2
};

export const status_add = {
  parent: status,
  id: 'status_add',
  path: '/add',
  label: 'add status'
};

export const measurement = {
  id: 'measurement',
  path: '/measurement',
  label: 'unit',
  icon: IconRulerMeasure
};

export const measurement_add = {
  parent: measurement,
  id: 'measurement_add',
  path: '/add',
  label: 'add measurement'
};

export const meter = {
  id: 'meter',
  path: '/meter',
  label: 'meter',
  icon: IconGauge
};

export const meter_add = {
  parent: meter,
  id: 'meter_add',
  path: '/add',
  label: 'add meter'
};

export const safety = {
  id: 'safety',
  path: '/safety',
  label: 'safety',
  icon: IconShieldHalf
};

export const safety_add = {
  parent: safety,
  id: 'safety_add',
  path: '/add',
  label: 'add safety'
};

export const store = {
  id: 'store',
  path: '/store',
  label: 'store',
  icon: IconBuildingWarehouse
};

export const store_add = {
  parent: store,
  id: 'store_add',
  path: '/add',
  label: 'add store'
};

export const supplier = {
  id: 'supplier',
  path: '/supplier',
  label: 'supplier',
  icon: IconTir
};

export const supplier_add = {
  parent: supplier,
  id: 'supplier_add',
  path: '/add',
  label: 'add supplier'
};

export const item = {
  id: 'item',
  path: '/item',
  label: 'item',
  icon: IconSitemap
};

export const item_add = {
  parent: item,
  id: 'item_add',
  path: '/add',
  label: 'add item'
};

export const receipt = {
  id: 'receipt',
  path: '/receipt',
  label: 'receipt',
  icon: IconReceipt
};

export const receipt_add = {
  parent: receipt,
  id: 'receipt_add',
  path: '/add',
  label: 'add receipt'
};

export const workOrder = {
  id: 'workOrder',
  path: '/work-order',
  label: 'work order',
  icon: IconBriefcase2
};
export const work_add = {
  parent: workOrder,
  id: 'work_add',
  path: '/add',
  label: 'add work order'
};

export const preventiveMaintenance = {
  id: 'preventiveMaintenance',
  path: '/preventive-maintenance',
  label: 'PM',
  icon: IconBuildings
};
export const preventiveMaintenance_add = {
  parent: preventiveMaintenance,
  id: 'preventiveMaintenance_add',
  path: '/add',
  label: 'Preventive Maintenance Add'
};
export const workRequest = {
  id: 'workRequest',
  path: '/work-request',
  label: 'Work Request',
  icon: IconMessageShare
};
export const workRequest_add = {
  parent: workRequest,
  id: 'workRequest_add',
  path: '/add',
  label: 'Work Request Add'
};

export const tenants = {
  id: 'tenants',
  path: '/tenants',
  label: 'tenants',
  icon: IconUserExclamation,
  isInActive: true
};

export const unit = {
  id: 'unit',
  path: '/unit',
  label: 'unit',
  icon: IconBuildingCommunity,
  isInActive: true
};
export const invoices = {
  id: 'invoices',
  path: '/invoices',
  label: 'invoices',
  icon: IconInvoice,
  isInActive: true
};

export const configuration = {
  id: 'configuration',
  path: '/configuration',
  label: 'configuration',
  icon: IconSettings,
  children: [types, status, measurement]
};
export const inventory = {
  id: 'inventory',
  path: '/inventory',
  label: 'inventory',
  icon: IconRocket,
  children: [item, receipt, store]
};
export const properties = {
  id: 'properties',
  path: '/properties',
  label: 'Properties',
  icon: IconBuildingEstate,
  children: [tenants, unit, invoices]
};

export const integrations = {
  id: 'integrations',
  path: '/integrations',
  label: 'Integrations',
  icon: IconTransformPoint,
  isInActive: true
};
export const jobplan = {
  id: 'job-plan',
  path: '/job-plan',
  label: 'Job Plan',
  icon: IconBriefcase
};

export const jobplan_add = {
  parent: jobplan,
  id: 'jobplan_add',
  path: '/add',
  label: 'jobplan Add'
};

export const login = {
  id: 'login',
  path: '/auth/login'
};

export const navigation = [
  dashboard,
  workOrder,
  workRequest,
  preventiveMaintenance,
  assets,
  location,
  meter,
  safety,
  supplier,
  Reporting,
  inventory,
  jobplan,
  configuration,
  properties,
  integrations
];
