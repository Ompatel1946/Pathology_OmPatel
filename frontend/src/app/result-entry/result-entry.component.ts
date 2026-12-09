import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService, errorText } from '../api.service';
import { ResultRequest, TestOrder, TestResult } from '../models';

/**
 * Screen 3 - Result Entry: pick a PENDING order, enter the result,
 * and view results of COMPLETED orders.
 */
@Component({
  selector: 'app-result-entry',
  imports: [FormsModule, DatePipe],
  templateUrl: './result-entry.component.html'
})
export class ResultEntryComponent implements OnInit {

  pendingOrders: TestOrder[] = [];
  completedOrders: TestOrder[] = [];
  result: ResultRequest = this.emptyResult();
  viewedResult: TestResult | null = null;   // result shown in the "View" panel
  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.api.getOrdersByStatus('PENDING').subscribe({
      next: data => this.pendingOrders = data,
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
    this.api.getOrdersByStatus('COMPLETED').subscribe({
      next: data => this.completedOrders = data,
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
  }

  /** The order currently chosen in the dropdown (to show its test and normal range). */
  get selectedOrder(): TestOrder | undefined {
    return this.pendingOrders.find(o => o.id === this.result.orderId);
  }

  save(form: NgForm): void {
    this.successMessage = '';
    this.errorMessage = '';
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.api.saveResult(this.result).subscribe({
      next: saved => {
        this.successMessage = 'Result saved. Order ' + saved.testOrder.orderNumber + ' is now COMPLETED.';
        this.viewedResult = saved;
        form.resetForm();
        this.result = this.emptyResult();
        this.loadOrders();
      },
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
  }

  viewResult(order: TestOrder): void {
    this.errorMessage = '';
    this.api.getResultByOrder(order.id).subscribe({
      next: data => this.viewedResult = data,
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
  }

  private emptyResult(): ResultRequest {
    return { orderId: null, resultValue: '', technicianNotes: '' };
  }
}
