import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { OrderRequest, ResultRequest, TestMaster, TestOrder, TestResult } from './models';

/**
 * One service with every call to the backend REST API.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {

  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ---------- Module 1: Test Master ----------
  getTests(name = ''): Observable<TestMaster[]> {
    return this.http.get<TestMaster[]>(this.baseUrl + '/tests', { params: { name } });
  }

  createTest(test: TestMaster): Observable<TestMaster> {
    return this.http.post<TestMaster>(this.baseUrl + '/tests', test);
  }

  // ---------- Module 2: Test Order ----------
  createOrder(order: OrderRequest): Observable<TestOrder> {
    return this.http.post<TestOrder>(this.baseUrl + '/orders', order);
  }

  getTodaysOrders(): Observable<TestOrder[]> {
    return this.http.get<TestOrder[]>(this.baseUrl + '/orders/today');
  }

  getOrdersByStatus(status: 'PENDING' | 'COMPLETED'): Observable<TestOrder[]> {
    return this.http.get<TestOrder[]>(this.baseUrl + '/orders', { params: { status } });
  }

  // ---------- Module 3: Result Entry ----------
  saveResult(result: ResultRequest): Observable<TestResult> {
    return this.http.post<TestResult>(this.baseUrl + '/results', result);
  }

  getResultByOrder(orderId: number): Observable<TestResult> {
    return this.http.get<TestResult>(this.baseUrl + '/results/order/' + orderId);
  }
}

/** Turns an HTTP error into a message that can be shown on screen. */
export function errorText(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return 'Cannot reach the server. Is the backend running on http://localhost:8080?';
  }
  return err.error?.message ?? 'Request failed (HTTP ' + err.status + ')';
}
