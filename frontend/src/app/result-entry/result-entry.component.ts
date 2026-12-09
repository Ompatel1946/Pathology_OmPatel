import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService, errorText } from '../api.service';
import { IconComponent } from '../icon.component';
import { ResultRequest, TestOrder, TestResult } from '../models';

/**
 * Screen 3 - Result Entry: pick a PENDING order, enter the result,
 * and view results of COMPLETED orders.
 */
@Component({
  selector: 'app-result-entry',
  imports: [FormsModule, DatePipe, IconComponent],
  templateUrl: './result-entry.component.html'
})
export class ResultEntryComponent implements OnInit {

  pendingOrders: TestOrder[] = [];
  completedOrders: TestOrder[] = [];
  result: ResultRequest = this.emptyResult();
  viewedResult: TestResult | null = null;   // result shown in the read-only card

  loadingPending = false;
  loadingCompleted = false;
  loadingResult = false;
  saving = false;
  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loadingPending = true;
    this.api.getOrdersByStatus('PENDING').subscribe({
      next: data => {
        this.pendingOrders = data;
        this.loadingPending = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.loadingPending = false;
      }
    });

    this.loadingCompleted = true;
    this.api.getOrdersByStatus('COMPLETED').subscribe({
      next: data => {
        this.completedOrders = data;
        this.loadingCompleted = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.loadingCompleted = false;
      }
    });
  }

  /** The order currently chosen in the dropdown (shown in the summary card). */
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
    this.saving = true;
    this.api.saveResult(this.result).subscribe({
      next: saved => {
        this.successMessage = 'Result saved. Order ' + saved.testOrder.orderNumber + ' is now COMPLETED.';
        this.viewedResult = saved;
        this.saving = false;
        this.result = this.emptyResult();
        form.resetForm(this.result);
        this.loadOrders();
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.saving = false;
      }
    });
  }

  viewResult(order: TestOrder): void {
    this.errorMessage = '';
    this.loadingResult = true;
    this.api.getResultByOrder(order.id).subscribe({
      next: data => {
        this.viewedResult = data;
        this.loadingResult = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.loadingResult = false;
      }
    });
  }

  private emptyResult(): ResultRequest {
    return { orderId: null, resultValue: '', technicianNotes: '' };
  }
}
