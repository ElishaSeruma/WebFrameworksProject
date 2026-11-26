import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { About } from './app/about/about';
import { Data } from './app/data/data';

bootstrapApplication(About, appConfig)
  .catch((err) => console.error(err));

bootstrapApplication(Data, appConfig)
  .catch((err) => console.error(err));
