import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService, errorText } from '../api.service';
import { IconComponent } from '../icon.component';
import { TestMaster } from '../models';

/**
 * Screen 1 - Test Master: add a test, list tests, search by name.
 */
@Component({
  selector: 'app-test-master',
  imports: [FormsModule, CurrencyPipe, IconComponent],
  templateUrl: './test-master.component.html'
})
export class TestMasterComponent implements OnInit {

  tests: TestMaster[] = [];
  searchName = '';
  searchedFor = '';            // search text of the list currently shown
  test: TestMaster = this.emptyTest();

  loading = false;             // true while the list is loading
  saving = false;              // true while the form is being saved
  successMessage = '';
  errorMessage = '';

  sampleTypes = ['Blood', 'Serum', 'Plasma', 'Urine', 'Stool'];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadTests();
  }

  /** Loads all tests, or the ones matching the search box (search is done by the backend). */
  loadTests(): void {
    this.loading = true;
    const name = this.searchName.trim();
    this.api.getTests(name).subscribe({
      next: data => {
        this.tests = data;
        this.searchedFor = name;
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.loading = false;
      }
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
    this.saving = true;
    this.api.createTest(this.test).subscribe({
      next: saved => {
        this.successMessage = 'Test "' + saved.testName + '" (' + saved.testCode + ') added successfully.';
        this.saving = false;
        this.test = this.emptyTest();
        form.resetForm(this.test);
        this.loadTests();
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = errorText(err);
        this.saving = false;
      }
    });
  }

  private emptyTest(): TestMaster {
    return { testName: '', testCode: '', sampleType: '', normalRange: '', price: null };
  }
}
