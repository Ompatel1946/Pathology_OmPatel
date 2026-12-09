import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService, errorText } from '../api.service';
import { OrderRequest, TestMaster, TestOrder } from '../models';

/**
 * Screen 2 - Test Order: create an order and list today's orders.
 */
@Component({
  selector: 'app-test-order',
  imports: [FormsModule],
  templateUrl: './test-order.component.html'
})
export class TestOrderComponent implements OnInit {

  tests: TestMaster[] = [];          // for the "Select Test" dropdown
  todaysOrders: TestOrder[] = [];
  order: OrderRequest = this.emptyOrder();
  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getTests().subscribe({
      next: data => this.tests = data,
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
    this.loadTodaysOrders();
  }

  loadTodaysOrders(): void {
    this.api.getTodaysOrders().subscribe({
      next: data => this.todaysOrders = data,
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
  }

  save(form: NgForm): void {
    this.successMessage = '';
    this.errorMessage = '';
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.api.createOrder(this.order).subscribe({
      next: saved => {
        this.successMessage = 'Order ' + saved.orderNumber + ' created with status ' + saved.status + '.';
        form.resetForm();
        this.order = this.emptyOrder();
        this.loadTodaysOrders();
      },
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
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
