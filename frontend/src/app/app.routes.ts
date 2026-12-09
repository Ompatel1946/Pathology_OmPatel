import { Routes } from '@angular/router';
import { TestMasterComponent } from './test-master/test-master.component';
import { TestOrderComponent } from './test-order/test-order.component';
import { ResultEntryComponent } from './result-entry/result-entry.component';

// Exactly three screens, one per module.
export const routes: Routes = [
  { path: '', redirectTo: 'tests', pathMatch: 'full' },
  { path: 'tests', component: TestMasterComponent },
  { path: 'orders', component: TestOrderComponent },
  { path: 'results', component: ResultEntryComponent },
  { path: '**', redirectTo: 'tests' }
];
