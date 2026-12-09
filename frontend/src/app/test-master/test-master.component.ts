import { Component, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService, errorText } from '../api.service';
import { TestMaster } from '../models';

/**
 * Screen 1 - Test Master: add a test, list tests, search by name.
 */
@Component({
  selector: 'app-test-master',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './test-master.component.html'
})
export class TestMasterComponent implements OnInit {

  tests: TestMaster[] = [];
  searchName = '';
  test: TestMaster = this.emptyTest();
  successMessage = '';
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadTests();
  }

  /** Loads all tests, or the ones matching the search box (search is done by the backend). */
  loadTests(): void {
    this.api.getTests(this.searchName.trim()).subscribe({
      next: data => this.tests = data,
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
  }

  clearSearch(): void {
    this.searchName = '';
    this.loadTests();
  }

  save(form: NgForm): void {
    this.successMessage = '';
    this.errorMessage = '';
    if (form.invalid) {
      form.control.markAllAsTouched();   // shows the red messages
      return;
    }
    this.api.createTest(this.test).subscribe({
      next: saved => {
        this.successMessage = 'Test "' + saved.testName + '" added.';
        form.resetForm();
        this.test = this.emptyTest();
        this.loadTests();
      },
      error: (err: HttpErrorResponse) => this.errorMessage = errorText(err)
    });
  }

  private emptyTest(): TestMaster {
    return { testName: '', testCode: '', sampleType: '', normalRange: '', price: null };
  }
}
