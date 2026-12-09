import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService, errorText } from '../api.service';
import { IconComponent } from '../icon.component';
import { OrderRequest, TestMaster, TestOrder } from '../models';

/**
 * Screen 2 - Test Order: create an order and list today's orders.
 */
@Component({
  selector: 'app-test-order',
  imports: [FormsModule, DatePipe, CurrencyPipe, IconComponent],
  templateUrl: './test-order.component.html'
})
export class TestOrderComponent implements OnInit {

  tests: TestMaster[] = [];          // for the "Select Test" dropdown
  todaysOrders: TestOrder[] = [];
  order: OrderRequest = this.emptyOrder();

  loadingTests = false;
  loadingOrders = false;
  saving = false;
  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadingTests = true;
    this.api.getTests().subscribe({
      next: data => {
        this.tests = data;
        this.loadingTests = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.loadingTests = false;
      }
    });
    this.loadTodaysOrders();
  }

  loadTodaysOrders(): void {
    this.loadingOrders = true;
    this.api.getTodaysOrders().subscribe({
      next: data => {
        this.todaysOrders = data;
        this.loadingOrders = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.loadingOrders = false;
      }
    });
  }

  /** The test chosen in the dropdown (to show its sample type, range and price). */
  get selectedTest(): TestMaster | undefined {
    return this.tests.find(t => t.id === this.order.testId);
  }

  get pendingCount(): number {
    return this.todaysOrders.filter(o => o.status === 'PENDING').length;
  }

  save(form: NgForm): void {
    this.successMessage = '';
    this.errorMessage = '';
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.saving = true;
    this.api.createOrder(this.order).subscribe({
      next: saved => {
        this.successMessage = 'Order ' + saved.orderNumber + ' created for ' + saved.patientName
          + '. Status: ' + saved.status + '.';
        this.saving = false;
        // resetForm(values) clears the 'touched' state AND puts today's date back
        this.order = this.emptyOrder();
        form.resetForm(this.order);
        this.loadTodaysOrders();
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.saving = false;
      }
    });
  }

  /** Today's date as yyyy-MM-dd (the format of <input type="date">), in local time. */
  private today(): string {
    const d = new Date();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + month + '-' + day;
  }

  private emptyOrder(): OrderRequest {
    return { patientName: '', phoneNumber: '', testId: null, orderDate: this.today() };
  }
}
