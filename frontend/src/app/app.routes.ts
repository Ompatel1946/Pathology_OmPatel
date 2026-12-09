import { Routes } from '@angular/router';
import { TestMasterComponent } from './test-master/test-master.component';
import { TestOrderComponent } from './test-order/test-order.component';
import { ResultEntryComponent } from './result-entry/result-entry.component';

// Exactly three screens, one per module.
// "data.title" is shown in the top header.
export const routes: Routes = [
  { path: '', redirectTo: 'tests', pathMatch: 'full' },
  { path: 'tests', component: TestMasterComponent, data: { title: 'Test Master' } },
  { path: 'orders', component: TestOrderComponent, data: { title: 'Test Order' } },
  { path: 'results', component: ResultEntryComponent, data: { title: 'Result Entry' } },
  { path: '**', redirectTo: 'tests' }
];
