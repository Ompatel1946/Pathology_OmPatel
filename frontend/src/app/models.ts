// Interfaces matching the JSON sent and returned by the Spring Boot API.

export interface TestMaster {
  id?: number;
  testName: string;
  testCode: string;
  sampleType: string;
  normalRange: string;
  price: number | null;
}

export interface TestOrder {
  id: number;
  orderNumber: string;
  patientName: string;
  phoneNumber: string;
  test: TestMaster;
  orderDate: string;          // "2026-12-09"
  status: 'PENDING' | 'COMPLETED';
}

export interface TestResult {
  id: number;
  testOrder: TestOrder;
  resultValue: string;
  technicianNotes: string;
  resultDate: string;
}

/** Body for POST /api/orders */
export interface OrderRequest {
  patientName: string;
  phoneNumber: string;
  testId: number | null;
  orderDate: string;
}

/** Body for POST /api/results */
export interface ResultRequest {
  orderId: number | null;
  resultValue: string;
  technicianNotes: string;
}
