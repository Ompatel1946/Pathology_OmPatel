import { registerLocaleData } from '@angular/common';
import localeEnIn from '@angular/common/locales/en-IN';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// Indian number format for prices, e.g. ₹1,50,000.00
registerLocaleData(localeEnIn);

bootstrapApplication(AppComponent, appConfig)
  .catch(err => console.error(err));
