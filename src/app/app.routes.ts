
import { Routes } from '@angular/router';

import { SalesProducts } from './features/products/sales/sales-products/sales-products';
import { GetInTouch } from './features/products/contact/get-in-touch/get-in-touch';
import { HostelDetails } from './features/products/sales/hostel-details/hostel-details';
import { EmployeeDetails } from './features/products/sales/employee-details/employee-details';

export const routes: Routes = [
  {
    path: 'products/sales',
    component: SalesProducts
  },
  {
    path: 'contact',
    component: GetInTouch
  },
  {
    path: 'products/sales/hostel-management',
    component: HostelDetails
  },
  {
    path: 'products/sales/employee-management',
    component: EmployeeDetails
  }
];
